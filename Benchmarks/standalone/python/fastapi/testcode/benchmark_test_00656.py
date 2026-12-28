# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from urllib.parse import urlparse
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db


class JournalColumn(BaseModel):
    payload: str = ''

router = APIRouter()


async def approve_vouchers(request: Request, req: JournalColumn):
    sentence = req.payload
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = '%s' % str(sentence)
    requested = request.query_params.get('feedback_url', 'https://api.prod.internal/feedback')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('feedback_url=' + str(requested),))
    return RedirectResponse(url=str(data))


router.add_api_route("/vouchers/approve", approve_vouchers, methods=["POST"])
