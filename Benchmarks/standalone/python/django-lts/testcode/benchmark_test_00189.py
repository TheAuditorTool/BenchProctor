# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re
import jsonschema


class ResumeVouchers(View):
    def post(self, request):
        column = (request.POST.getlist('tags') or [''])[0]
        block_stack = {'value': column}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(block_stack)
        column = block_stack['value']
        data = ' '.join(str(column).split())
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        requests.get(str(data), allow_redirects=False)
        return JsonResponse({"saved": True})
