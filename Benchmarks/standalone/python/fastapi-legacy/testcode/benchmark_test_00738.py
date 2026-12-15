# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.api_route("/prices/activate/{id:path}", methods=["POST"])
async def activate_prices(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = path_value if path_value else 'default'
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}
