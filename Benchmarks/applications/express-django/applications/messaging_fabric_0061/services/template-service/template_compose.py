# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json


@csrf_exempt
def compose_template(request):
    snippet = json.loads(request.body or b'{}').get("messaging_payload", "")
    parsed = yaml.safe_load(snippet)
    return JsonResponse({'parsed': str(parsed)}, status=200)
