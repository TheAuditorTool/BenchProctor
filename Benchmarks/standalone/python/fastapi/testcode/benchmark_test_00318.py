# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


async def reopen_customers(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = '%s' % (path_value,)
    return HTMLResponse('<div>' + str(data) + '</div>')


router.add_api_route("/customers/reopen/{id:path}", reopen_customers, methods=["POST"])
