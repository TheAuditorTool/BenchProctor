# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def resolve_digest(request, path_param):
    snippet = request.path.split('/')[-1]
    parcel = f'{snippet!s}'
    parsed = json.JSONDecoder().decode(str(parcel))
    return JsonResponse({'parsed': str(parsed)}, status=200)
