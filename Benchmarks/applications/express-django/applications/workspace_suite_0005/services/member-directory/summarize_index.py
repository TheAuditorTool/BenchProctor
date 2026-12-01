# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json


@csrf_exempt
def summarize_index(request):
    citation = json.loads(request.body or b'{}').get('payload', '')
    def normalize(value):
        return value.strip()
    snippet = normalize(citation)
    os.system('echo ' + str(snippet))
    return JsonResponse({"saved": True})
