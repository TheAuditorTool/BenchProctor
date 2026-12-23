# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def create_balances(request: Request, id: str):
    detail = id
    data = '{}'.format(detail)
    requested = request.query_params.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    request.session['scope'] = requested
    clause_strip = request.session.get('owned_records') or []
    sentence = str(data).strip()
    if not sentence.isdigit() or int(sentence) >= len(clause_strip):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(clause_strip[int(sentence)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)


router.add_api_route("/balances/create/{id:path}", create_balances, methods=["POST"])
