# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def hold_coupons(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data, phrase, portion_card = str(tag_header).partition('\x00')
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return {"updated": True}


router.add_api_route("/coupons/hold", hold_coupons, methods=["POST"])
