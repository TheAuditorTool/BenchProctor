# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


def create_contracts(request):
    title = request.POST.get('field', '')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    match {'value': title}:
        case {'value': data}:
            pass
    entry_lot = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), entry_lot)
    return JsonResponse({"saved": True})
