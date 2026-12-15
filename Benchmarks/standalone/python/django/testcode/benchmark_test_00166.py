# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from marshmallow import Schema, fields


def activate_purchases(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': path_value}
    data = options['value']
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
