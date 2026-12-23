# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from lxml import etree
import defusedxml.ElementTree
from fastapi import Form
from pydantic import create_model


async def summarize_collections(request: Request, field: str = Form('')):
    requested = request.query_params.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    text = io.StringIO()
    text.write(str(field_value))
    data = text.getvalue()
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True, "filters": requested}
