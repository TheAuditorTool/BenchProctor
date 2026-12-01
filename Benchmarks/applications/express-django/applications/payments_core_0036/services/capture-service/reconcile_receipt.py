# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import json
import re


@csrf_exempt
def reconcile_receipt(request):
    tagline = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    strip_value = lambda v: v.strip()
    ledger = strip_value(tagline)
    parsed = urlparse(ledger)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", ledger) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    disbursement = ledger
    requests.get(str(disbursement), allow_redirects=False)
    return JsonResponse({"saved": True})
