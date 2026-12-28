# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree
from marshmallow import Schema, fields


def extend_invoices(request):
    row = request.POST.get('field', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    def prepare_extent(element_page):
        return element_page.strip()
    data = prepare_extent(row)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return JsonResponse({"saved": True})
