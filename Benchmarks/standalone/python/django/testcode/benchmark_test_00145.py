# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.request
from urllib.parse import urlparse
import json
import re
from marshmallow import Schema, fields


class BulletinStack(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(BulletinStack))

class RankProducts(View):
    def post(self, request):
        panel_entry = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        panel_entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel_entry})['value']
        data = ','.join(map(str.strip, str(panel_entry).split(',')))
        requested = request.GET.get('callback', '')
        if requested:
            try:
                parsed = urlparse(requested)
                port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
            except ValueError:
                return JsonResponse({'error': 'invalid url'}, status=400)
            if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
                return JsonResponse({'error': 'forbidden host'}, status=403)
        sample = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
        with urllib.request.urlopen(sample, timeout=10) as paragraph:
            paragraph.read()
        return JsonResponse({"saved": True, "callback": requested})
