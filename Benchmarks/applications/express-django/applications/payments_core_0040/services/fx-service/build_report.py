# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re


@csrf_exempt
def build_report(request):
    note = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    kind = 'json' if str(note).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            ledger = str(note).strip()
        case _:
            ledger = str(note)
    parsed = urlparse(ledger)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", ledger) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    disbursement = ledger
    s = socket.create_connection((urllib.parse.urlparse(str(disbursement)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
