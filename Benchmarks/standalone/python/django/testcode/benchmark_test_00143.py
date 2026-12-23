# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re
import jsonschema
import contextvars


manifesto_strip: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def submit_donations(request):
    piece = request.META.get('HTTP_REFERER', '')
    content_line = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(content_line)
    piece = content_line['value']
    manifesto_strip.set(piece)
    data = manifesto_strip.get()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    requests.head(str(data), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
