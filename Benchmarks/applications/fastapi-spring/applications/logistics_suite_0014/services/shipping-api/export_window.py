# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def export_window(request: Request):
    transcript = request.headers.get('x-custom-header', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    reader = make_reader(transcript)
    parcel = reader()
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', parcel)
    return {"updated": True}


router.add_api_route("/export_window", export_window, methods=["POST"])
