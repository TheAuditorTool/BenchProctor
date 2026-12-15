# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def validate_summary(request: Request, id: str):
    summary = request.path_params.get('id', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    reader = make_reader(summary)
    restock = reader()
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(restock))
    return {"updated": True}


router.add_api_route("/validate_summary/{id:path}", validate_summary, methods=["POST"])
