# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re
from pydantic import create_model


def unlock_locations(request):
    page = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    def recast_block(fragment_entry):
        yield fragment_entry
    data = next(recast_block(page))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
