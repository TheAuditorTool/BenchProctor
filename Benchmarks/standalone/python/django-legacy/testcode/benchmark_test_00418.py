# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import io
from marshmallow import Schema, fields
from app_runtime import db


def reserve_payouts(request):
    requested = request.GET.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('filters=' + str(requested),))
    chunk = request.POST.get('field', '')
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    data = [heading_item for heading_item in [chunk, None] if heading_item is not None][0]
    sheet = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return JsonResponse({'root': sheet.getroot().tag}, status=200)


urlpatterns = [
    path("payouts/reserve", reserve_payouts, name="payouts-reserve"),
]
