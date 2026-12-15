# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/leases/hold/{id:path}")
async def hold_leases(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = '%s' % str(path_value)
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
