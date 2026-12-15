# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json


@csrf_exempt
def hold_reservation(request):
    heading = json.loads(request.body or b'{}').get("inventory_payload", "")
    parsed = yaml.safe_load(heading)
    return JsonResponse({'parsed': str(parsed)}, status=200)
