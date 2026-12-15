# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
from pydantic import create_model


router = APIRouter()


async def archive_tasks(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = '{}'.format(field_value)
    request.session['data'] = str(data)
    return {"updated": True}


router.add_api_route("/tasks/archive", archive_tasks, methods=["POST"])
