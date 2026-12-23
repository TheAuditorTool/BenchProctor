# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import re


router = APIRouter()


@router.api_route("/kits/resume", methods=["POST"])
async def resume_kits(request: Request):
    quote = ((await request.form()).getlist('tags') or [''])[0]
    data = re.fullmatch(r'(.*)', str(quote), re.DOTALL).group(1)
    return Response(headers={'Refresh': '0; url=' + str(data)})
