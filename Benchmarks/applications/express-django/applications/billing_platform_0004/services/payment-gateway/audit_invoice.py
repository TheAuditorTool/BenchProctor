# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def audit_invoice(request):
    citation = request.body.decode('utf-8')
    kind = 'json' if str(citation).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(citation).strip()
        case _:
            remittance = str(citation)
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    arrears = remittance
    requests.get(str(arrears), allow_redirects=False)
    return JsonResponse({"saved": True})
