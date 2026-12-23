# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import requests
from pydantic import create_model


async def cancel_vendors(request: Request):
    record = (request.headers.getlist('x-tag') or [''])[0]
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    def lay_sheet(item_column):
        return item_column.strip()
    data = lay_sheet(record)
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
