# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import json
import re
from marshmallow import Schema, fields


class ReconcileCategories(View):
    def post(self, request):
        listing = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        element_row = 'json' if str(listing).lstrip().startswith('{') else 'text'
        match element_row:
            case 'json':
                data = str(listing).strip()
            case _:
                data = str(listing)
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        requests.get(str(data), allow_redirects=False)
        return JsonResponse({"saved": True})
