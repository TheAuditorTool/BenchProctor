# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from sqlalchemy import text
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


@router.post("/summarize_report")
async def summarize_report(request: Request):
    summary = (await request.body()).decode('utf-8')
    remittance = base64.b64decode(summary).decode('utf-8', 'ignore')
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(remittance) + "'")).all()
    return {"updated": True}
