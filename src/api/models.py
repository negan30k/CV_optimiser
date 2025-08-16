from pydantic import BaseModel
from typing import Optional, Dict, Any

class AnalysisInput(BaseModel):
    resume_path: str
    job_description_path: str

class AnalysisTask(BaseModel):
    task_id: str
    status: str
    result: Optional[Dict[str, Any]] = None

class AnalysisResult(BaseModel):
    task_id: str
    status: str
    result: Dict[str, Any]
