# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def lock_venues(request: Request):
    heading = request.headers.get('x-forwarded-for', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = '%s' % str(heading)
    requested = request.query_params.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    request.session['scope'] = requested
    topic_panel = request.session.get('owned_records') or []
    card = str(data).strip()
    if not card.isdigit() or int(card) >= len(topic_panel):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(topic_panel[int(card)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)


router.add_api_route("/venues/lock", lock_venues, methods=["POST"])
