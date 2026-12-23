# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from urllib.parse import urlparse
import urllib.parse
import re
import jsonschema
from app_runtime import db


def merge_tenants(request):
    block = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = '{}'.format(block)
    requested = request.GET.get('docs_url', 'https://cdn.pycdn.io/docs')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('docs_url=' + str(requested),))
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
