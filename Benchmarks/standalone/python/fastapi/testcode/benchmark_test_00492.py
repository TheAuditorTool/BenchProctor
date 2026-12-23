# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import defusedxml.ElementTree
from pydantic import create_model


router = APIRouter()


@router.post("/plan")
async def plan_milestones(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    caption = io.StringIO()
    caption.write(str(raw_body))
    data = caption.getvalue()
    requested = request.query_params.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return {"updated": True, "filters": requested}
