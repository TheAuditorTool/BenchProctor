# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.api_route("/packages/notify", methods=["POST"])
async def notify_packages(request: Request):
    panel = request.headers.get('x-custom-header', '')
    detail_panel = 'json' if str(panel).lstrip().startswith('{') else 'text'
    match detail_panel:
        case 'json':
            data = str(panel).strip()
        case _:
            data = str(panel)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
