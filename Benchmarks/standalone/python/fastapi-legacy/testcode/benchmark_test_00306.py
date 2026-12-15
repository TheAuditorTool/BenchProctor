# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pydantic import create_model


router = APIRouter()


async def activate_pickups(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data, _sep, _rest = str(tag_value).partition('\x00')
    return FileResponse('/var/app/data/' + str(data))


router.add_api_route("/pickups/activate", activate_pickups, methods=["POST"])
