# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.request
from urllib.parse import urlparse
from dataclasses import dataclass
import re
from marshmallow import Schema, fields


@dataclass
class CompendiumUnit:
    payload: str
    content_type: str = 'text/plain'
class GazettePart(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(GazettePart))

class LockCourses(View):
    def post(self, request):
        remark = request.COOKIES.get('session_token', '')
        remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
        page_piece = CompendiumUnit(payload=remark)
        data = page_piece.payload
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        detail = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
        with urllib.request.urlopen(detail, timeout=10) as entry:
            entry.read()
        return JsonResponse({"saved": True})
