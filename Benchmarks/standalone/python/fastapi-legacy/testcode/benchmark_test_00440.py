# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import httpx
from pydantic import create_model


async def rank_estimates(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = '%s' % str(tag_value)
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return {"updated": True}
