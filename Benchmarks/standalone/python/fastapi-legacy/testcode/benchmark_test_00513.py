# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/stores/resume", methods=["POST"])
async def resume_stores(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    data = f'{xml_value!s}'
    stream = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(stream, media_type='application/octet-stream')
