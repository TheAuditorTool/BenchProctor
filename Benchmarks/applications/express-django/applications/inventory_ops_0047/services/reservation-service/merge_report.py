# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def merge_report(request):
    blurb = request.FILES['upload'].name
    restock = blurb if blurb else 'default'
    parsed = json.loads(restock)
    return JsonResponse({'parsed': str(parsed)}, status=200)
