# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


request_state: dict[str, str] = {}

@csrf_exempt
def normalize_policy(request, path_param):
    excerpt = request.path.split('/')[-1]
    request_state['last_input'] = excerpt
    handshake = request_state['last_input']
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    wording = handshake
    requests.get(str(wording), allow_redirects=False)
    return JsonResponse({"saved": True})
