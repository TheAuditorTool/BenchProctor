# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/format_session")
async def format_session(request: Request):
    tagline = (request.headers.getlist('x-tag') or [''])[0]
    reader = make_reader(tagline)
    persona = reader()
    os.system('echo ' + str(persona))
    return {"updated": True}
