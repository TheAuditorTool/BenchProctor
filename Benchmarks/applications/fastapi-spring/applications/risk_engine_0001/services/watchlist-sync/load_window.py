# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from sqlalchemy import text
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


async def load_window(request: Request):
    heading = request.query_params.get('id', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    grievance = '{}'.format(heading)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", grievance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    verdict = grievance
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(verdict) + "'"))).all()
    return {"updated": True}


router.add_api_route("/load_window", load_window, methods=["POST"])
