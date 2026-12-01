# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import json
import re


@csrf_exempt
def merge_roster(request):
    blurb = json.loads(request.body or b'{}').get('payload', '')
    kind = 'json' if str(blurb).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            inquiry = str(blurb).strip()
        case _:
            inquiry = str(blurb)
    parsed = urlparse(inquiry)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", inquiry) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    grievance = inquiry
    requests.get(str(grievance), allow_redirects=False)
    return JsonResponse({"saved": True})
