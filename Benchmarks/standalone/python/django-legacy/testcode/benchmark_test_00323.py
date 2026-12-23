# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
from urllib.parse import urlparse
import re
from pydantic import create_model
from app_runtime import db


def close_shipments(request):
    clause = request.POST.get('field', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = re.fullmatch(r'(.*)', str(clause), re.DOTALL).group(1)
    requested = request.GET.get('callback', 'https://api.prod.internal/status')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('callback=' + str(requested),))
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(record_sheet) <= 32 for record_sheet in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    return HttpResponse(status=302, headers={'Location': str(data)})


urlpatterns = [
    path("shipments/close", close_shipments, name="shipments-close"),
]
