# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


def convert_group(page):
    def combine_row():
        return page.strip()
    return combine_row
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


async def reschedule_programs(request: Request):
    user_id = request.query_params.get('id', '')
    sentence_extent = convert_group(user_id)
    data = sentence_extent()
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    contact = user.name.lower()
    return JSONResponse({'contact': contact}, status_code=200)


router.add_api_route("/programs/reschedule", reschedule_programs, methods=["POST"])
