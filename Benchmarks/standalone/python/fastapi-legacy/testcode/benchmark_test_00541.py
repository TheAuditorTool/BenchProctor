# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import jsonschema
from pydantic import create_model


router = APIRouter()


@router.post("/returns/reassign")
async def reassign_returns(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    data = f'{forwarded_host!s}'
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return {"updated": True, "page": page}
