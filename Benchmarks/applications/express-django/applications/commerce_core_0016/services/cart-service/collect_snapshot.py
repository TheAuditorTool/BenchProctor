# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import requests


@csrf_exempt
def collect_snapshot(request):
    heading = json.loads(request.body or b'{}').get('payload', '')
    voucher = json.loads(heading).get('value', '')
    requests.get(str(voucher), allow_redirects=False)
    return JsonResponse({"saved": True})
