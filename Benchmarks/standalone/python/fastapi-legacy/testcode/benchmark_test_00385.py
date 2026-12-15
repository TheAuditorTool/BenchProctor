# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import sys
from pydantic import create_model


async def summarize_benefits(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data, _sep, _rest = str(upload_name).partition('\x00')
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
