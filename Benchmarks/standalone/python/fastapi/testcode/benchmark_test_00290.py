# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
import defusedxml.ElementTree
from pydantic import create_model


async def rank_patients(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    caption = list(str(raw_body).split(','))
    cell_batch = []
    while caption:
        cell_batch.append(caption.pop(0).strip())
    data = ','.join(cell_batch)
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return {"updated": True}
