# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from marshmallow import Schema, fields


@csrf_exempt
def collect_config(request):
    note = request.POST.get('field', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    fields = {'value': note}
    grievance = fields.get('value', '')
    httpx.request('GET', str(grievance), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
