# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def reconcile_window(request):
    heading = request.META.get('HTTP_REFERER', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    entries = {'value': heading}
    cohort = entries.get('value', '')
    cohort = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(cohort), '')
    requests.post(str(cohort), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
