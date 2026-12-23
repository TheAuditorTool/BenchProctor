# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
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


@router.post("/rotate_window")
async def rotate_window(request: Request):
    with open('/tmp/data', 'r') as fh:
        blurb = fh.read()
    handshake, _sep, _rest = str(blurb).partition('\x00')
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(handshake) + "'"))).all()
    return {"updated": True}
