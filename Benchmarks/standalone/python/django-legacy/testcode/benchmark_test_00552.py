# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.request
from urllib.parse import urlparse
import re
from marshmallow import Schema, fields


class BundlePanel(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(BundlePanel))

def activate_balances(request):
    card = request.GET.get('id', '')
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    data = card if card else 'default'
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    record_tile = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(record_tile, timeout=10) as item:
        item.read()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("balances/activate", activate_balances, name="balances-activate"),
]
