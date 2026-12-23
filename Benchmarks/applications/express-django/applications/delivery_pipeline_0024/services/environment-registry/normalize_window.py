# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import socket
import urllib.parse
from urllib.parse import urlparse
import re
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def normalize_window(request):
    passage = request.FILES['upload'].read().decode('utf-8', 'ignore')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    form = FormData(payload=passage)
    heading = form.payload
    try:
        parsed = urlparse(heading)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", heading) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(heading)).hostname, 80))
    return JsonResponse({"saved": True})
