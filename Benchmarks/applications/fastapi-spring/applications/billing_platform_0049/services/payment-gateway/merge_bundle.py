# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


async def merge_bundle(request: Request):
    citation = request.headers.get('x-custom-header', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    dunning = '{}'.format(citation)
    subprocess.call(['echo', dunning], shell=False)
    return {"updated": True}


router.add_api_route("/merge_bundle", merge_bundle, methods=["POST"])
