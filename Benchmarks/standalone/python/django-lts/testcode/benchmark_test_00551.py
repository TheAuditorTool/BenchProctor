# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from marshmallow import Schema, fields


def plan_forecasts(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '%s' % (path_value,)
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
