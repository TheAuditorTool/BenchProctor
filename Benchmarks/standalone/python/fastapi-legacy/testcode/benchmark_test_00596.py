# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from urllib.parse import urlparse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


def settle_item(sample):
    def rework_line():
        return sample.strip()
    return rework_line

router = APIRouter()


@router.post("/menus/merge")
async def merge_menus(request: Request):
    requested = request.query_params.get('area', 'orders')
    passage_page = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = passage_page.get(str(requested), '/')
    request.session['area'] = requested
    quote = (request.headers.getlist('x-tag') or [''])[0]
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    segment = settle_item(quote)
    data = segment()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JSONResponse({'error': 'invalid url'}, status_code=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    return Response(status_code=302, headers={'Location': str(data)})
