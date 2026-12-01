# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def reconcile_window(request):
    heading = request.body.decode('utf-8')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    parsed = json.loads(parcel)
    return JsonResponse({'parsed': str(parsed)}, status=200)
