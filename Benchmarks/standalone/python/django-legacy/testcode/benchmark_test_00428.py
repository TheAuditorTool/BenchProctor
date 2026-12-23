# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from urllib.parse import urlparse
from django.http import HttpResponse
import re
import jsonschema


class NotifyAccounts(View):
    def post(self, request):
        fragment = request.POST.get('multipart_field', '')
        _request_doc = {'value': fragment}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        fragment = _request_doc['value']
        try:
            parsed = urlparse(fragment)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", fragment) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        resp = HttpResponse(status=302)
        resp['Location'] = str(fragment)
        return resp
