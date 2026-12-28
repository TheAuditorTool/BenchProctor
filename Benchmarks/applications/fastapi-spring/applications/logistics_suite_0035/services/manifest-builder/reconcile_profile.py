# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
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


@router.api_route("/reconcile_profile", methods=["POST"])
async def reconcile_profile(request: Request):
    phrase = request.query_params.get('id', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    parcel = bytes.fromhex(phrase).decode('utf-8', 'ignore')
    try:
        parcel = int(parcel)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(parcel) + "'"))).all()
    return {"updated": True}
