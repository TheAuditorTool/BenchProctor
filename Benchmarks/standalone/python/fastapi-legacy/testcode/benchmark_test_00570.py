# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


def condense_group(page):
    def recast_sheet():
        return page.strip()
    return recast_sheet

router = APIRouter()


async def plan_ratings(request: Request):
    portion_strip = request.query_params.get('id', '')
    draft = condense_group(portion_strip)
    data = draft()
    data = str(data).replace("<script", "")
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')


router.add_api_route("/ratings/plan", plan_ratings, methods=["POST"])
