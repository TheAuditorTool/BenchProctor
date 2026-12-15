# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
from pydantic import create_model


async def reassign_refunds(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    parts = str(upload_text).split(',')
    data = ' '.join(parts)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
