# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse


router = APIRouter()


@router.api_route("/merge_report", methods=["POST"])
async def merge_report(request: Request):
    memo = (await request.form()).get('field', '')
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(verdict) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
