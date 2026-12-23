# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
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


async def batch_estimates(request: Request):
    fragment = getattr((await request.form()).get('upload'), 'filename', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    if fragment:
        data = fragment
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with Session(_engine) as _session:
        _session.scalars(select(User).order_by(text(str(data)))).all()
    return {"updated": True}


router.add_api_route("/estimates/batch", batch_estimates, methods=["POST"])
