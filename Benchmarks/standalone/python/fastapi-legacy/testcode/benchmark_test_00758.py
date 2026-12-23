# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db, db_conn


router = APIRouter()


async def publish_shipments(request: Request, id: str):
    summary = id
    if summary:
        data = summary
    else:
        data = ''
    requested = request.query_params.get('offset', '0')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('offset=' + str(requested),))
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}


router.add_api_route("/shipments/publish/{id:path}", publish_shipments, methods=["POST"])
