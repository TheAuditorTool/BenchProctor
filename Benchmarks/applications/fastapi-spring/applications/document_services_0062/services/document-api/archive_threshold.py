# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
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


async def archive_threshold(request: Request, id: str):
    excerpt = request.path_params.get('id', '')
    dossier = ' '.join(str(excerpt).split())
    try:
        dossier = int(dossier)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = ' + str(dossier)))).all()
    return {"updated": True}


router.add_api_route("/archive_threshold/{id:path}", archive_threshold, methods=["POST"])
