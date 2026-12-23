# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.api_route("/reservations/batch", methods=["POST"])
async def batch_reservations(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data = tag_header if tag_header else 'default'
    os.system('echo ' + str(data))
    return {"updated": True}
