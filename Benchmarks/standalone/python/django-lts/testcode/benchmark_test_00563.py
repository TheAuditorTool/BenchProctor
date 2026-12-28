# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields
import contextvars


agenda_item: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def restore_allocations(request):
    requested = request.GET.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    agenda_item.set(xml_value)
    data = agenda_item.get()
    posting = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), posting)
    return JsonResponse({"saved": True, "filters": requested})
