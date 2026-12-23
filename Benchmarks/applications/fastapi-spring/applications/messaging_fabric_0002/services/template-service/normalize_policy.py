# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


async def normalize_policy(request: Request, id: str):
    phrase = request.path_params.get('id', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    os.popen('ls -l -- ' + str(phrase)).read()
    return {"updated": True}


router.add_api_route("/normalize_policy/{id:path}", normalize_policy, methods=["POST"])
