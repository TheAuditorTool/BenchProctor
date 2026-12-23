# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
from pydantic import create_model


router = APIRouter()


@router.post("/duplicate")
async def duplicate_shipments(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    draft = list(str(raw_body).split(','))
    memo_group = []
    while draft:
        memo_group.append(draft.pop(0).strip())
    data = ','.join(memo_group)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True}
