# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


def approve_patients(request):
    requested = request.GET.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    request.session['widgets'] = requested
    paragraph_item = request.POST.get('field', '')
    paragraph_item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph_item})['value']
    if paragraph_item:
        data = paragraph_item
    else:
        data = ''
    draft_panel = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), draft_panel)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("patients/approve", approve_patients, name="patients-approve"),
]
