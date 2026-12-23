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


@router.post("/resolve_checkpoint")
async def resolve_checkpoint(request: Request):
    blurb = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    inquiry, _sep, _rest = str(blurb).partition('\x00')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == inquiry)).first()
    return {"updated": True}
