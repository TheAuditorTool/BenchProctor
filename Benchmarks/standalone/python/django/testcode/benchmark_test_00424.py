# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re
import jsonschema
import contextvars


agenda_sheet: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class RestoreSubscriptions(View):
    def post(self, request):
        requested = request.GET.get('feedback_url', 'https://api.prod.internal/feedback')
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        slot = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': slot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        slot = _request_doc['value']
        agenda_sheet.set(slot)
        data = agenda_sheet.get()
        text_leaf = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        data = text_leaf.get(str(data), 'https://status.pycdn.io/health')
        requests.get(str(data), allow_redirects=False)
        return JsonResponse({"saved": True, "feedback_url": requested})
