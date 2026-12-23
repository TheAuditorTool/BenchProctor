# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse


router = APIRouter()


async def normalize_snapshot(request: Request):
    wording = (await request.form()).get('multipart_field', '')
    return FileResponse('/var/app/data/' + str(wording))


router.add_api_route("/normalize_snapshot", normalize_snapshot, methods=["POST"])
