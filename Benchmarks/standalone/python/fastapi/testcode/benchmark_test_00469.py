# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import functools


router = APIRouter()


@router.api_route("/warehouses/transfer", methods=["POST"])
async def transfer_warehouses(request: Request):
    sheet = (await request.form()).get('multipart_field', '')
    remark_lot = functools.partial(''.join, [str(sheet)])
    data = remark_lot()
    requested = request.query_params.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    exec(str(data))
    return {"updated": True, "archived": requested}
