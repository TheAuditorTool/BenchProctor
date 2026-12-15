# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import json
from pydantic import create_model


router = APIRouter()


async def rotate_record(request: Request):
    subject = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    parts = str(subject).split(',')
    byline = ' '.join(parts)
    subprocess.Popen(['ls', '-l', '--', byline], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}


router.add_api_route("/rotate_record", rotate_record, methods=["POST"])
