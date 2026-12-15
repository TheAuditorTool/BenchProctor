# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import requests


async def price_installments(request: Request):
    user_id = request.query_params.get('id', '')
    data = str(user_id)[:1048576]
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
