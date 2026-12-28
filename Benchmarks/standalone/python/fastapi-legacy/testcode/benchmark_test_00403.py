# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import io
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/quotes/transfer", methods=["POST"])
async def transfer_quotes(request: Request):
    requested = request.query_params.get('folder', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('folder=' + str(requested),))
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    posting = io.StringIO()
    posting.write(str(xml_value))
    data = posting.getvalue()
    record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
