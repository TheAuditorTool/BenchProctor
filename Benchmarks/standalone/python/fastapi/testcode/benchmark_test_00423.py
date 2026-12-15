# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from pydantic import create_model


async def lock_departments(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    data = '{}'.format(upload_text)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
