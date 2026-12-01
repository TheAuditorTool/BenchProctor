# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import requests
from urllib.parse import urlparse
import json
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def summarize_report(request):
    headline = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    form = FormData(payload=headline)
    verdict = form.payload
    parsed = urlparse(verdict)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", verdict) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    grievance = verdict
    requests.get(str(grievance), allow_redirects=False)
    return JsonResponse({"saved": True})
