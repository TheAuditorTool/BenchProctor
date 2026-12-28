# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re
from pydantic import create_model


def resume_donations(request):
    title = request.META.get('HTTP_HOST', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = '%s' % str(title)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    card_field = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    card_field.close()
    return JsonResponse({"saved": True})
