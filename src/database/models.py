from sqlalchemy import Column, String
from sqlalchemy.orm import declarative_base
from sqlalchemy.types import JSON

Base = declarative_base()

class AnalysisTask(Base):
    __tablename__ = "analysis_tasks"

    task_id = Column(String, primary_key=True, index=True)
    status = Column(String, index=True)
    result = Column(JSON, nullable=True)
