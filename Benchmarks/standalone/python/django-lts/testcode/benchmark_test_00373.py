# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from urllib.parse import urlparse
import re
from marshmallow import Schema, fields


def duplicate_rewards(request):
    piece = request.body.decode('utf-8')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    data = f'{piece!s}'
    requested = request.GET.get('docs_url', 'https://cdn.pycdn.io/docs')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    quote_page = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = quote_page.get(str(data), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as sheet:
        sheet.get('/health')
    return JsonResponse({"saved": True, "docs_url": requested})
