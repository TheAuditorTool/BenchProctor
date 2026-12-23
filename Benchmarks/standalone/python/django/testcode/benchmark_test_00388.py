# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
from urllib.parse import urlparse
import re
import jsonschema


class PrioritizeGrants(View):
    def post(self, request):
        sample = request.META.get('HTTP_REFERER', '')
        sheet_field = {'value': sample}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sheet_field)
        sample = sheet_field['value']
        restate_unit = lambda card: card.strip()
        data = restate_unit(sample)
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as piece:
            piece.get('/health')
        return JsonResponse({"saved": True})
