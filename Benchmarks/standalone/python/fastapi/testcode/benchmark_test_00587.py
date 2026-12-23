# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.post("/detail")
async def detail_tours(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    assemble_leaf = lambda element: element.strip()
    data = assemble_leaf(header_value)
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': data, 'id': 1}])
    db_conn.commit()
    return {"updated": True}
