# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from lxml import etree
from fastapi import Form
from pydantic import create_model


async def notify_tours(request: Request, field: str = Form('')):
    requested = request.query_params.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    extent_piece = field
    extent_piece = create_model('_RequestModel', value=(str | None, None))(value=extent_piece).value
    data = '%s' % (extent_piece,)
    for section, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True, "filters": requested}
