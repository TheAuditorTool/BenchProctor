# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from lxml import etree
from fastapi import Form
from pydantic import create_model


async def merge_menus(request: Request, field: str = Form('')):
    requested = request.query_params.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    outline = field
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = '%s' % (outline,)
    for panel_page, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return {"updated": True, "filters": requested}
