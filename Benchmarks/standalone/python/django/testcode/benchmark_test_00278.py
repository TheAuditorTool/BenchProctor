# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def archive_transfers(request):
    column = request.META.get('HTTP_X_FORWARDED_FOR', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    data, note_panel, snapshot = str(column).partition('\x00')
    record = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(record)}, status=200)


urlpatterns = [
    path("transfers/archive", archive_transfers, name="transfers-archive"),
]
