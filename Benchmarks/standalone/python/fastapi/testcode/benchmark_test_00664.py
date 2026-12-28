# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from app_runtime import db, db_conn


router = APIRouter()


async def rate_wishlists(request: Request):
    requested = request.query_params.get('article', '3')
    requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = :id', {'id': requested})]
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('article=' + str(requested),))
    item_row = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    parts = []
    for tile in str(item_row).split(','):
        parts.append(tile.strip())
    data = ','.join(parts)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/wishlists/rate", rate_wishlists, methods=["POST"])
