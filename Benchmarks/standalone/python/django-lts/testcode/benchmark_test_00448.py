# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields
from app_runtime import db


def track_promotions(request):
    requested = request.GET.get('columns', '<columns/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    part = request.POST.get('field', '')
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    data = '%s' % str(part)
    portion_item = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), portion_item)
    return JsonResponse({"saved": True})
