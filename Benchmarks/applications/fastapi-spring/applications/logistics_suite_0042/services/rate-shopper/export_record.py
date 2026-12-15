# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from fastapi.responses import JSONResponse
from pydantic import create_model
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


@router.post("/export_record")
async def export_record(request: Request):
    blurb = request.headers.get('user-agent', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    consignment = ','.join(parts)
    try:
        _coerced = int(consignment)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    parcel = _coerced
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users WHERE id = ' + str(parcel))).all()
    return {"updated": True}
