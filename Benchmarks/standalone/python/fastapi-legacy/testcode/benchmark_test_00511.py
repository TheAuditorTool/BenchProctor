# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def transfer_payouts(request: Request):
    section = request.query_params.get('id', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = re.fullmatch(r'(.*)', str(section), re.DOTALL).group(1)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)


router.add_api_route("/payouts/transfer", transfer_payouts, methods=["POST"])
