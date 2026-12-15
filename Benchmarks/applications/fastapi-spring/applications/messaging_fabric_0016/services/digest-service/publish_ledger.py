# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from pydantic import create_model


router = APIRouter()


async def publish_ledger(request: Request):
    transcript = (await request.body()).decode('utf-8')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    def normalize(value):
        return value.strip()
    bulletin = normalize(transcript)
    stream = io.FileIO('/var/app/data/' + str(bulletin))
    return StreamingResponse(stream, media_type='application/octet-stream')


router.add_api_route("/publish_ledger", publish_ledger, methods=["POST"])
