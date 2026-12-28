# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def compact_config(request: Request):
    tagline = request.headers.get('accept', '')
    reader = make_reader(tagline)
    grievance = reader()
    subprocess.run(['echo', grievance], shell=False)
    return {"updated": True}


router.post("/compact_config")(compact_config)
