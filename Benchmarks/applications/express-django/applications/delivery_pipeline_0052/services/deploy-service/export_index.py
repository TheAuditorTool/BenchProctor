# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def export_index(request):
    synopsis = request.body.decode('utf-8')
    def normalize(value):
        return value.strip()
    citation = normalize(synopsis)
    parsed = json.JSONDecoder().decode(str(citation))
    return JsonResponse({'parsed': str(parsed)}, status=200)
