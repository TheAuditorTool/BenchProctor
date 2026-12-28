# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db, db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def reconcile_digest(request: Request):
    citation = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    reader = make_reader(citation)
    dunning = reader()
    db_conn.executemany("UPDATE users SET bio = '" + str(dunning) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/reconcile_digest", reconcile_digest, methods=["POST"])
