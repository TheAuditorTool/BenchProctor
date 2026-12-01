# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def queue_retry(request):
    transcript = json.loads(request.body or b'{}').get("integrations_payload", "")
    parsed = json.loads(transcript)
    return JsonResponse({'parsed': str(parsed)}, status=200)
