# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pydantic import create_model


router = APIRouter()


async def fetch_bundle(request: Request):
    heading = (await request.body()).decode('utf-8')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    return FileResponse('/var/app/data/' + str(heading))


router.add_api_route("/fetch_bundle", fetch_bundle, methods=["POST"])
