# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
import jsonschema
from app_runtime import db


router = APIRouter()


@router.post("/budgets/transfer")
async def transfer_budgets(request: Request):
    row = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    def gather_line(portion_column):
        return portion_column.strip()
    data = gather_line(row)
    requested = request.query_params.get('docs_url', '')
    if requested:
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JSONResponse({'error': 'invalid url'}, status_code=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JSONResponse({'error': 'forbidden host'}, status_code=403)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('docs_url=' + str(requested),))
    slot_entry = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = slot_entry.get(str(data), '/')
    return Response(headers={'Refresh': '0; url=' + str(data)})
