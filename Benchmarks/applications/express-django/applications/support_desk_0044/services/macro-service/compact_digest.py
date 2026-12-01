# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def compact_digest(request):
    citation = request.POST.get('field', '')
    pending = list(str(citation).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    grievance = ','.join(collected)
    parsed = urlparse(grievance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", grievance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    inquiry = grievance
    requests.get(str(inquiry), allow_redirects=False)
    return JsonResponse({"saved": True})
