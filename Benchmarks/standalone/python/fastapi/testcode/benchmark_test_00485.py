# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def merge_locations(request: Request):
    sample = (request.headers.getlist('x-tag') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    rework_tile = lambda cell_batch: cell_batch.strip()
    data = rework_tile(sample)
    record = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    record.close()
    return {"updated": True}


router.add_api_route("/locations/merge", merge_locations, methods=["POST"])
