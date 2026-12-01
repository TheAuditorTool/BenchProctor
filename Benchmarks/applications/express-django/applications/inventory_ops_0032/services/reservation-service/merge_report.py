# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def merge_report(request):
    preface = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    parts = []
    for token in str(preface).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    parsed = json.loads(backorder)
    return JsonResponse({'parsed': str(parsed)}, status=200)
