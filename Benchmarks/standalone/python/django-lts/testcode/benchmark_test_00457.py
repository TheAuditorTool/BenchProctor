# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields


def merge_prices(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = ' '.join(str(path_value).split())
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("prices/merge/<path:path_param>", merge_prices, name="prices-merge"),
]
