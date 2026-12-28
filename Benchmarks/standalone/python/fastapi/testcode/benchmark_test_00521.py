# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.api_route("/grants/confirm", methods=["POST"])
async def confirm_grants(request: Request):
    section = request.headers.get('x-forwarded-host', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    notice_block = []
    for field in str(section).split(','):
        notice_block.append(field.strip())
    data = ','.join(notice_block)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
