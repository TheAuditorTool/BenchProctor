# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model


@csrf_exempt
def annotate_ledger(request):
    caption = request.META.get('HTTP_AUTHORIZATION', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    parsed = json.loads(bulletin)
    return JsonResponse({'parsed': str(parsed)}, status=200)
