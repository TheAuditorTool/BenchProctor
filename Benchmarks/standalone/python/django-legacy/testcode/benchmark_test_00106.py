# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from urllib.parse import urlparse
import urllib.parse
import re
from pydantic import create_model


def assign_categories(request):
    item = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    data = re.fullmatch(r'(.*)', str(item), re.DOTALL).group(1)
    requested = request.GET.get('section', 'catalog')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True, "section": requested})
