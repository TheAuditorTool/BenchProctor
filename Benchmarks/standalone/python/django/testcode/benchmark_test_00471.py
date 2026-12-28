# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


def unlock_listings(request):
    sample = request.body.decode('utf-8')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    entry_field = 'json' if str(sample).lstrip().startswith('{') else 'text'
    match entry_field:
        case 'json':
            data = str(sample).strip()
        case _:
            data = str(sample)
    requested = request.GET.get('widgets', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    note_column = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), note_column)
    return JsonResponse({"saved": True, "widgets": requested})


urlpatterns = [
    path("listings/unlock", unlock_listings, name="listings-unlock"),
]
