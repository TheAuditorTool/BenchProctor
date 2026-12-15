# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.post("/publish_metric")
async def publish_metric(request: Request):
    notice = request.cookies.get('session_token', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    reader = make_reader(notice)
    gauge = reader()
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id')), {'id': gauge}).all()
    return {"updated": True}
