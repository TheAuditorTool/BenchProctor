# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/enrollments/close", methods=["POST"])
async def close_enrollments(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data, _sep, _rest = str(upload_name).partition('\x00')
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(processed), file=sys.stderr)
    return {"updated": True}
