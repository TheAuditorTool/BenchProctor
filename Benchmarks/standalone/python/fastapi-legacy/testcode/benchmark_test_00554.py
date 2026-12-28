# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from app_runtime import db_conn


def extend_item(subject):
    def compose_piece():
        return subject.strip()
    return compose_piece

router = APIRouter()


async def rate_rentals(request: Request):
    phrase_batch = (request.headers.getlist('x-tag') or [''])[0]
    element = extend_item(phrase_batch)
    data = element()
    requested = request.query_params.get('offset', '0')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    request.session['offset'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY ' + str(data) + ' LIMIT ?)', [(10,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/rentals/rate", rate_rentals, methods=["POST"])
