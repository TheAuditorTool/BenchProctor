# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def annotate_case(request):
    headline = request.COOKIES.get('session_token', '')
    kind = 'json' if str(headline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            verdict = str(headline).strip()
        case _:
            verdict = str(headline)
    parsed = json.loads(verdict)
    return JsonResponse({'parsed': str(parsed)}, status=200)
