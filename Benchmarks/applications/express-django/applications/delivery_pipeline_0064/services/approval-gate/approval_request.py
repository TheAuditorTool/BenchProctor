# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def request_approval(request):
    paragraph = json.loads(request.body or b'{}').get("delivery_payload", "")
    parsed = json.JSONDecoder().decode(str(paragraph))
    return JsonResponse({'parsed': str(parsed)}, status=200)
