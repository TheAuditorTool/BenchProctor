# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re
from marshmallow import Schema, fields


class HoldDepartments(View):
    def post(self, request):
        page = request.body.decode('utf-8')
        page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
        data = ','.join(map(str.strip, str(page).split(',')))
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        excerpt_group = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
        excerpt_group.close()
        return JsonResponse({"saved": True})
