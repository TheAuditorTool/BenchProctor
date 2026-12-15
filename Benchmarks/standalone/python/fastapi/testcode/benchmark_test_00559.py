# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


async def list_tasks(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = '%s' % (header_value,)
    request.session.update({'data': str(data)})
    return {"updated": True}


router.add_api_route("/tasks/list", list_tasks, methods=["POST"])
