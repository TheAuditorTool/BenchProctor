# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re


@csrf_exempt
def resolve_statement(request):
    subtitle = request.POST.get('multipart_field', '')
    remittance = f'{subtitle!s}'
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    arrears = remittance
    s = socket.create_connection((urllib.parse.urlparse(str(arrears)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
