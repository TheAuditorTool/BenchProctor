# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from urllib.parse import urlparse
from dataclasses import dataclass
import socket
import urllib.parse
import re
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class DuplicatePortfolios(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
        form = FormData(payload=cookie_value)
        data = form.payload
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        target_url = data
        s = socket.create_connection((urllib.parse.urlparse(str(target_url)).hostname, 80))
        s.close()
        return JsonResponse({"saved": True})
