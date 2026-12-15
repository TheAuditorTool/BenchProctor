# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


async def plan_surveys(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    parts = []
    for token in str(upload_text).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return {"updated": True}


router.add_api_route("/surveys/plan", plan_surveys, methods=["POST"])
