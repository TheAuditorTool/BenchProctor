# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re
from marshmallow import Schema, fields


class CancelMemberships(View):
    def post(self, request):
        requested = request.GET.get('topic', 'status')
        passage = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = passage.get(str(requested), 'https://status.pycdn.io/health')
        column_leaf = request.COOKIES.get('session_token', '')
        column_leaf = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column_leaf})['value']
        def gather_entry(portion_item):
            yield portion_item
        data = next(gather_entry(column_leaf))
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return JsonResponse({"saved": True, "topic": requested})
