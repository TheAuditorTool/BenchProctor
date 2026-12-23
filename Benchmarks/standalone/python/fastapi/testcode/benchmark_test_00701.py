# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


async def schedule_vehicles(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    clause = io.StringIO()
    clause.write(str(raw_body))
    data = clause.getvalue()
    requested = request.query_params.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True, "filters": requested}
