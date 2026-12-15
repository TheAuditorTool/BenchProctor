# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException


router = APIRouter()


async def list_benefits(request: Request):
    user_id = request.query_params.get('id', '')
    data = bytes.fromhex(user_id).decode('utf-8', 'ignore')
    raise HTTPException(status_code=303, headers={'Location': str(data)})


router.add_api_route("/benefits/list", list_benefits, methods=["POST"])
