# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


almanac_unit = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.api_route("/articles/split", methods=["POST"])
async def split_articles(request: Request):
    subject = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = '%s' % str(subject)
    with Session(almanac_unit) as panel_page:
        text = panel_page.scalars(select(User).where(User.name == str(data))).first()
    listing = text.name.lower()
    return JSONResponse({'contact': listing}, status_code=200)
