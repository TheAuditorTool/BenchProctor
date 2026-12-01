# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def summarize_profile(request):
    blurb = request.POST.get('multipart_field', '')
    inquiry = ' '.join(str(blurb).split())
    parsed = urlparse(inquiry)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", inquiry) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    grievance = inquiry
    requests.get(str(grievance), allow_redirects=False)
    return JsonResponse({"saved": True})
