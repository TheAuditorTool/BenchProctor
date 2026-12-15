# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from pydantic import create_model


router = APIRouter()


async def archive_policy(request: Request):
    subject = request.headers.get('user-agent', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    pending = list(str(subject).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    byline = ','.join(collected)
    yaml.load(byline, Loader=yaml.UnsafeLoader)
    return {"updated": True}


router.add_api_route("/archive_policy", archive_policy, methods=["POST"])
