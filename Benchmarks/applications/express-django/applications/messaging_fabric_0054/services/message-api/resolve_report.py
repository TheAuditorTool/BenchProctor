# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def resolve_report(request):
    subtitle = request.META.get('HTTP_ORIGIN', '')
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    parsed = json.JSONDecoder().decode(str(bulletin))
    return JsonResponse({'parsed': str(parsed)}, status=200)
