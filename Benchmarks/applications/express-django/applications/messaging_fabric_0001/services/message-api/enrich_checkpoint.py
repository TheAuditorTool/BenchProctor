# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def enrich_checkpoint(request):
    footnote = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    bulletin = f'{footnote!s}'
    parsed = json.loads(bulletin)
    return JsonResponse({'parsed': str(parsed)}, status=200)
