# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
from types import SimpleNamespace
import re


@csrf_exempt
def compact_digest(request):
    heading = request.META.get('HTTP_HOST', '')
    ns = SimpleNamespace(payload=heading)
    parcel = getattr(ns, 'payload')
    parsed = urlparse(parcel)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", parcel) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    consignment = parcel
    requests.get(str(consignment), allow_redirects=False)
    return JsonResponse({"saved": True})
