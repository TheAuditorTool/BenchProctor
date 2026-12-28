# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from urllib.parse import urlparse
import json
import re
from pydantic import create_model


@csrf_exempt
def merge_header(request):
    citation = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    dunning = ' '.join(str(citation).split())
    try:
        parsed = urlparse(dunning)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", dunning) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    httpx.request('GET', str(dunning), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
