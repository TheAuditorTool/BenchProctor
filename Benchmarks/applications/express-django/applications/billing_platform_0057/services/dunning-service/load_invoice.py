# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def load_invoice(request):
    caption = request.META.get('HTTP_USER_AGENT', '')
    kind = 'json' if str(caption).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(caption).strip()
        case _:
            remittance = str(caption)
    parsed = json.JSONDecoder().decode(str(remittance))
    return JsonResponse({'parsed': str(parsed)}, status=200)
