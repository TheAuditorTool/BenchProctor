# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import defusedxml.ElementTree
import json
from marshmallow import Schema, fields
from app_runtime import db


def review_balances(request):
    item = request.POST.get('field', '')
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    try:
        data = json.loads(item).get('value', item)
    except (json.JSONDecodeError, AttributeError):
        data = item
    requested = request.GET.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('columns=' + str(requested),))
    for passage_field, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return JsonResponse({"saved": True})
