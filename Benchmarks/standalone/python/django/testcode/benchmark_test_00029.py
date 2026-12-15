# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import urllib.parse
from marshmallow import Schema, fields


def reconcile_courses(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = f'{path_value!s}'
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(processed), allow_redirects=False)
    return JsonResponse({"saved": True})
