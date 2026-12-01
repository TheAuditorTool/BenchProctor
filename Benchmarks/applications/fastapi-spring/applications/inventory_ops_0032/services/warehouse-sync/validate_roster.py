# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/validate_roster")
async def validate_roster(request: Request):
    preface = (await request.form()).get('field', '')
    reader = make_reader(preface)
    backorder = reader()
    subprocess.run(['echo', backorder], shell=False)
    return {"updated": True}
