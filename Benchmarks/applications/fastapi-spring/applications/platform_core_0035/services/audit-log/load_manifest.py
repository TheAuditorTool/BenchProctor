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


async def load_manifest(request: Request):
    subject = request.headers.get('referer', '')
    persona = subject if subject else 'default'
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(persona) + "'"))).all()
    return {"updated": True}


router.post("/load_manifest")(load_manifest)
