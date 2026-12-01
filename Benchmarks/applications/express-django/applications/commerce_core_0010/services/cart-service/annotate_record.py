# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re
from app_runtime import redis_client


@csrf_exempt
def annotate_record(request):
    transcript = redis_client.get('user_data')
    parts = str(transcript).split(',')
    voucher = ' '.join(parts)
    parsed = urlparse(voucher)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", voucher) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    backorder = voucher
    requests.get(str(backorder), allow_redirects=False)
    return JsonResponse({"saved": True})
