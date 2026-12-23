# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import json
import functools
from pydantic import create_model


router = APIRouter()


async def assign_accounts(request: Request):
    memo = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    listing_batch = functools.partial(''.join, [str(memo)])
    data = listing_batch()
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)


router.add_api_route("/accounts/assign", assign_accounts, methods=["POST"])
