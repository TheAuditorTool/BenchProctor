# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def collect_supplier(request):
    transcript = json.loads(request.body or b'{}').get('payload', '')
    strip_value = lambda v: v.strip()
    backorder = strip_value(transcript)
    parsed = json.JSONDecoder().decode(str(backorder))
    return JsonResponse({'parsed': str(parsed)}, status=200)
