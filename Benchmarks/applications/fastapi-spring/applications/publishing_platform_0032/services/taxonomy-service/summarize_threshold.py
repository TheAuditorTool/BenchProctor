# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
import json
from pydantic import create_model


router = APIRouter()


async def summarize_threshold(request: Request):
    subject = request.headers.get('referer', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    try:
        byline = json.loads(subject).get('value', subject)
    except (json.JSONDecodeError, AttributeError):
        byline = subject
    addendum = os.path.join('/var/app/data', os.path.basename(byline))
    shutil.copy(addendum, '/var/app/exports/')
    return {"updated": True}


router.post("/summarize_threshold")(summarize_threshold)
