# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db_conn


def convert_tile(topic):
    def recast_leaf():
        return topic.strip()
    return recast_leaf

router = APIRouter()


async def pin_wishlists(request: Request):
    element_record = (request.headers.getlist('x-tag') or [''])[0]
    element = convert_tile(element_record)
    data = element()
    requested = request.query_params.get('offset', '0')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    request.session['offset'] = requested
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/wishlists/pin", pin_wishlists, methods=["POST"])
