# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.post("/resolve_ledger")
async def resolve_ledger(request: Request):
    caption = request.headers.get('authorization', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == caption)).first()
    return {"updated": True}
