# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


def price_vendors(request):
    block = request.body.decode('utf-8')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    row_leaf = 'json' if str(block).lstrip().startswith('{') else 'text'
    match row_leaf:
        case 'json':
            data = str(block).strip()
        case _:
            data = str(block)
    requested = request.GET.get('widgets', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    remark = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), remark)
    return JsonResponse({"saved": True, "widgets": requested})
