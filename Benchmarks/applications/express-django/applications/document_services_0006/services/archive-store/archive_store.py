# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def store_archive(request):
    excerpt = json.loads(request.body or b'{}').get("documents_payload", "")
    parsed = json.JSONDecoder().decode(str(excerpt))
    return JsonResponse({'parsed': str(parsed)}, status=200)
