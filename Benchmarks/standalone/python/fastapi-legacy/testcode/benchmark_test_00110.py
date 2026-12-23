# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import defusedxml.ElementTree
from fastapi import Form
from pydantic import create_model


router = APIRouter()


@router.post("/budgets/summarize")
async def summarize_budgets(request: Request, field: str = Form('')):
    requested = request.query_params.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    memo = io.StringIO()
    memo.write(str(field_value))
    data = memo.getvalue()
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return {"updated": True, "filters": requested}
