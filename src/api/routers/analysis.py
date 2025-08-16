import uuid
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from src.api.models import AnalysisInput, AnalysisTask as AnalysisTaskModel
from src.database.models import AnalysisTask
from src.database.session import get_db

router = APIRouter()

@router.post("/start", response_model=AnalysisTaskModel, status_code=202)
async def start_analysis(analysis_input: AnalysisInput, request: Request, db: Session = Depends(get_db)):
    """
    Starts a new analysis task.
    """
    task_id = str(uuid.uuid4())
    db_task = AnalysisTask(task_id=task_id, status="pending", result=None)
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    
    # Enqueue the background job
    await request.app.state.redis.enqueue_job("run_analysis", task_id)
    
    return db_task

@router.get("/{task_id}", response_model=AnalysisTaskModel)
async def get_analysis_status(task_id: str, db: Session = Depends(get_db)):
    """
    Retrieves the status of an analysis task.
    """
    db_task = db.query(AnalysisTask).filter(AnalysisTask.task_id == task_id).first()
    if db_task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    return db_task
