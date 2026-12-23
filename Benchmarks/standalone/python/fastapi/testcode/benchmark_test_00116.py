# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from pydantic import create_model
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class AlbumPart(BaseModel):
    payload: str = ''
def make_reader(raw):
    def read():
        return raw.strip()
    return read
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.post("/shipments/unlock")
async def unlock_shipments(request: Request, req: AlbumPart):
    sample = req.payload
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    reader = make_reader(sample)
    data = reader()
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == data)).first()
    return {"updated": True}
