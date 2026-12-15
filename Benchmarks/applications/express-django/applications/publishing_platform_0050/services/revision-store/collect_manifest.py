# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import json
import re
from pydantic import create_model


@csrf_exempt
def collect_manifest(request):
    synopsis = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    match {'value': synopsis}:
        case {'value': byline}:
            pass
    try:
        parsed = urlparse(byline)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", byline) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    addendum = byline
    requests.head(str(addendum), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
