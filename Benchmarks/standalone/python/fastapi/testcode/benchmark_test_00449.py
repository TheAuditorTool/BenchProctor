# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import json


router = APIRouter()


async def reassign_transfers(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    return Response(content='name,status\r\n' + str(nested_value) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


router.add_api_route("/transfers/reassign", reassign_transfers, methods=["POST"])
