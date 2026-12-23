# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def normalize_threshold(request, path_param):
    subtitle = request.path.split('/')[-1]
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    if subtitle:
        grievance = subtitle
    else:
        grievance = ''
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(grievance), '')
    requests.get(str(grievance), allow_redirects=False)
    return JsonResponse({"saved": True})
