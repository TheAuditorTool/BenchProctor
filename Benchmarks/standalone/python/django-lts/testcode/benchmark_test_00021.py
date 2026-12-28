# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from marshmallow import Schema, fields
import contextvars


roster_sheet: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def detail_leases(request):
    requested = request.GET.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    roster_sheet.set(xml_value)
    data = roster_sheet.get()
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return JsonResponse({"saved": True, "filters": requested})
