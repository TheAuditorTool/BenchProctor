# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import html
from django.http import HttpResponse
from urllib.parse import urlparse
import json
import re
from pydantic import create_model


class CancelPrices(View):
    def post(self, request):
        posting = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
        text_strip = {'value': posting}
        data = text_strip.get('value', '')
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        part = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return HttpResponse(part, content_type='text/html')
