# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
import xml.sax
import defusedxml.sax
import defusedxml.ElementTree
import jsonschema


def arrange_tile(extent):
    def present_lot():
        return extent.strip()
    return present_lot

async def extend_periods(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    slot_record = arrange_tile(xml_value)
    data = slot_record()
    requested = request.query_params.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['widgets'] = requested
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}
