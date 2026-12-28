# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def archive_refunds(request):
    record = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    data = str(record).replace('\x00', '')
    piece_tile = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    panel = piece_tile.get(str(data))
    value = panel.upper()
    return JsonResponse({'plan': value}, status=200)


urlpatterns = [
    path("refunds/archive", archive_refunds, name="refunds-archive"),
]
