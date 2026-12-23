# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import base64
from pydantic import create_model


router = APIRouter()


@router.api_route("/collect_metric", methods=["POST"])
async def collect_metric(request: Request):
    snippet = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    strip_value = lambda v: v.strip()
    gauge = strip_value(snippet)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', gauge)
    return {"updated": True}
