# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.api_route("/subscriptions/finalize/{id:path}", methods=["POST"])
async def finalize_subscriptions(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (path_value,))
    return {"updated": True}
