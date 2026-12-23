# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re
from pydantic import create_model


@csrf_exempt
def format_comment(request):
    blurb = request.META.get('HTTP_HOST', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    pending = list(str(blurb).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    wording = ','.join(collected)
    try:
        parsed = urlparse(wording)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", wording) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    s = socket.create_connection((urllib.parse.urlparse(str(wording)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
