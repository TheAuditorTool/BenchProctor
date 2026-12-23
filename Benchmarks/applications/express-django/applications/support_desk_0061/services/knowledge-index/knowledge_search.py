# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json


@csrf_exempt
def search_knowledge(request):
    tagline = json.loads(request.body or b'{}').get("support_payload", "")
    if tagline not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.system('echo ' + str(tagline))
    return JsonResponse({"saved": True})
