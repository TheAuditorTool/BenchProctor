# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from urllib.parse import urlparse
import re
from marshmallow import Schema, fields


@csrf_exempt
def format_batch(request):
    wording = request.META.get('HTTP_REFERER', '')
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    ledger = ','.join(map(str.strip, str(wording).split(',')))
    try:
        parsed = urlparse(ledger)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", ledger) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    with httpx.Client(base_url=str(ledger), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})
