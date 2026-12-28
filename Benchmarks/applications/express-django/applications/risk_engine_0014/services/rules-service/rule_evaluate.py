# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model
from pathlib import Path


@csrf_exempt
def evaluate_rule(request):
    notice = json.loads(request.body or b'{}').get("risk_payload", "")
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    allowed = {'config.json', 'index.html', 'readme.md'}
    if notice not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    verdict = '/var/app/data/' + notice
    Path(verdict).write_text('data')
    return JsonResponse({"saved": True})
