# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db, db_conn


router = APIRouter()


async def annotate_stock(request: Request):
    caption = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    if caption:
        restock = caption
    else:
        restock = ''
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': restock, 'id': 1}])
    db_conn.commit()
    return {"updated": True}


router.post("/annotate_stock")(annotate_stock)
