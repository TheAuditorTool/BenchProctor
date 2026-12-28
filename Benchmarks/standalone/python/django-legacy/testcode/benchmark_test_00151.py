# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
from urllib.parse import urlparse
import re
from pydantic import create_model


class SuspendCarriers(View):
    def post(self, request):
        detail = request.FILES['upload'].read().decode('utf-8', 'ignore')
        detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
        data, summary_card, phrase = str(detail).partition('\x00')
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as element:
            element.get('/health')
        return JsonResponse({"saved": True})
