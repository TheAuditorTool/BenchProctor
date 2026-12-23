# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree
import defusedxml.ElementTree
import json
from marshmallow import Schema, fields
from app_runtime import db


def duplicate_receipts(request):
    remark = request.POST.get('field', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    try:
        data = json.loads(remark).get('value', remark)
    except (json.JSONDecodeError, AttributeError):
        data = remark
    requested = request.GET.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('columns=' + str(requested),))
    for heading_block, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return JsonResponse({"saved": True})
