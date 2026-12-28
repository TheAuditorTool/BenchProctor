# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from urllib.parse import urlparse
import json
import re
from pydantic import create_model
from app_runtime import db


def lock_branches(request):
    extent = json.loads(request.body or b'{}').get('payload', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = str(extent).replace('\x00', '')
    requested = request.GET.get('callback', 'https://api.prod.internal/status')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('callback=' + str(requested),))
    notice_strip = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = notice_strip.get(str(data), '/')
    return HttpResponse(status=302, headers={'Location': str(data)})
