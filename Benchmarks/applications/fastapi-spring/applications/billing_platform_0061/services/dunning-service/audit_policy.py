# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


@router.api_route("/audit_policy/{id:path}", methods=["POST"])
async def audit_policy(request: Request, id: str):
    footnote = request.path_params.get('id', '')
    if footnote:
        remittance = footnote
    else:
        remittance = ''
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id')), {'id': remittance}).all()
    return {"updated": True}
