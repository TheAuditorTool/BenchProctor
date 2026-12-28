# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


async def audit_alert(request: Request, id: str):
    heading = request.path_params.get('id', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    cohort = '%s' % (heading,)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(cohort))
    return {"updated": True}


router.add_api_route("/audit_alert/{id:path}", audit_alert, methods=["POST"])
