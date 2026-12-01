# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/enrich_bundle/{id}")
async def enrich_bundle(request: Request, id: str):
    preface = request.path_params.get('id', '')
    reader = make_reader(preface)
    handshake = reader()
    subprocess.run(['echo', handshake], shell=False)
    return {"updated": True}
