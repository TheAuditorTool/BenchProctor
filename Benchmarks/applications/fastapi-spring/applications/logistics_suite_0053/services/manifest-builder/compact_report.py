# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def compact_report(request: Request):
    heading = (await request.body()).decode('utf-8')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    reader = make_reader(heading)
    parcel = reader()
    base = Path('/var/app/data').resolve()
    candidate = (base / parcel).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    consignment = str(candidate)
    os.unlink(consignment)
    return {"updated": True}


router.add_api_route("/compact_report", compact_report, methods=["POST"])
