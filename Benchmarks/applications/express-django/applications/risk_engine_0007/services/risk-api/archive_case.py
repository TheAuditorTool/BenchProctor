# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json


@csrf_exempt
def archive_case(request):
    headline = json.loads(request.body or b'{}').get('payload', '')
    pending = list(str(headline).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    verdict = ','.join(collected)
    parsed = yaml.safe_load(verdict)
    return JsonResponse({'parsed': str(parsed)}, status=200)
