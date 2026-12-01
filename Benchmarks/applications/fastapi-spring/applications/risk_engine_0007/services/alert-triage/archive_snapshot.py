# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
import re
from starlette.responses import JSONResponse
import os
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.post("/archive_snapshot")
async def archive_snapshot(request: Request):
    headline = os.environ.get('RISK_INPUT_0007', '')
    verdict = '%s' % str(headline)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", verdict):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = verdict
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(grievance) + "'")).all()
    return {"updated": True}
