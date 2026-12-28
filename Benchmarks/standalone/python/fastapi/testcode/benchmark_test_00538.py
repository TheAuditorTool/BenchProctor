# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
from sqlalchemy import text
from pydantic import create_model
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.post("/approve")
async def approve_drivers(request: Request):
    draft = request.query_params.get('id', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = unquote(draft)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
    return {"updated": True}
