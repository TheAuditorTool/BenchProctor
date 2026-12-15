# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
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


async def format_batch(request: Request):
    headline = os.environ.get('PAYMENTS_INPUT_0023', '')
    strip_value = lambda v: v.strip()
    disbursement = strip_value(headline)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == disbursement)).first()
    return {"updated": True}


router.add_api_route("/format_batch", format_batch, methods=["POST"])
