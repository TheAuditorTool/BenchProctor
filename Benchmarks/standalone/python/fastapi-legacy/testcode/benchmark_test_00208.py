# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


async def update_menus(request: Request, id: str):
    path_value = id
    data = ','.join(map(str.strip, str(path_value).split(',')))
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return {"updated": True}


router.add_api_route("/menus/update/{id:path}", update_menus, methods=["POST"])
