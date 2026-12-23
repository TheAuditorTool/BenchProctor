# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def enrich_subscription(request):
    tagline = json.loads(request.body or b'{}').get('payload', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    def normalize(value):
        return value.strip()
    bulletin = normalize(tagline)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', bulletin)
    return JsonResponse({"saved": True})
