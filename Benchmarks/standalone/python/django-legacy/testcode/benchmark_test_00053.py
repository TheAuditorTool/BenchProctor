# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from urllib.parse import urlparse
from django.http import HttpResponse
import json
import re
from pydantic import create_model


class PriceReservations(View):
    def post(self, request):
        page = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        page = create_model('_RequestModel', value=(str | None, None))(value=page).value
        data, sentence_page, topic = str(page).partition('\x00')
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        resp = HttpResponse(status=302)
        resp['Location'] = str(data)
        return resp
