# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


@router.post("/agreements/merge")
async def merge_agreements(request: Request):
    user_id = request.query_params.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    slot = io.StringIO()
    slot.write(str(user_id))
    data = slot.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
