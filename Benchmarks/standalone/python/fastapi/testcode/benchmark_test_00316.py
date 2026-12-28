# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
from pydantic import create_model


router = APIRouter()


async def split_accounts(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    field = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
    match field:
        case 'json':
            data = str(raw_body).strip()
        case _:
            data = str(raw_body)
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JSONResponse({'text': text}, status_code=200)


router.add_api_route("/accounts/split", split_accounts, methods=["POST"])
