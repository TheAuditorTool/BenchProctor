# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re
from pydantic import create_model


def prioritize_prescriptions(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    parts = str(header_value).split(',')
    data = ' '.join(parts)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    target_url = data
    requests.head(str(target_url), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
