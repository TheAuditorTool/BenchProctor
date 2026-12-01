# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from starlette.responses import JSONResponse
import re
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.post("/enrich_receipt")
async def enrich_receipt(request: Request):
    with open('/etc/app/config.json', 'r') as fh:
        transcript = fh.read()
    if not re.fullmatch("^(asc|desc|name|created)$", str(transcript)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    restock = transcript
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users ORDER BY ' + str(restock))).all()
    return {"updated": True}
