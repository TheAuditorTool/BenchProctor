# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import requests


async def update_warehouses(request: Request):
    sentence = request.query_params.get('id', '')
    data = '%s' % (sentence,)
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
