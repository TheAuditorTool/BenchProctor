# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from pydantic import create_model


router = APIRouter()


async def create_units(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = str(raw_body).replace('\x00', '')
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}


router.add_api_route("/units/create", create_units, methods=["POST"])
