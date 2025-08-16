import time
from sqlalchemy.orm import Session
from src.database.session import SessionLocal
from src.database.models import AnalysisTask
import json

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

async def run_analysis(ctx, task_id: str):
    """
    A mock analysis task that simulates a long-running job.
    """
    print(f"Starting analysis for task: {task_id}")
    db: Session = next(get_db())

    # 1. Update task status to "running"
    db_task = db.query(AnalysisTask).filter(AnalysisTask.task_id == task_id).first()
    if not db_task:
        print(f"Task {task_id} not found.")
        return

    db_task.status = "running"
    db.commit()

    # 2. Simulate long-running analysis
    time.sleep(10) # Simulate work
    result = {"message": "Analysis complete!", "details": "The resume and job description align well."}
    
    # 3. Update task with final result
    db_task.status = "completed"
    db_task.result = json.dumps(result)
    db.commit()

    print(f"Finished analysis for task: {task_id}")
    return len(result)
