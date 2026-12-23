# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


async def show_leases(request: Request):
    title = request.headers.get('host', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = '%s' % str(title)
    request.session.update({'data': str(data)})
    return {"updated": True}


router.add_api_route("/leases/show", show_leases, methods=["POST"])
