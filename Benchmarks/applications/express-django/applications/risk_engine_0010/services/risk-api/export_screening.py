# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import json
import re
from app_runtime import db


@csrf_exempt
def export_screening(request):
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    try:
        verdict = json.loads(passage).get('value', passage)
    except (json.JSONDecodeError, AttributeError):
        verdict = passage
    try:
        parsed = urlparse(verdict)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", verdict) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    requests.get(str(verdict), allow_redirects=False)
    return JsonResponse({"saved": True})
