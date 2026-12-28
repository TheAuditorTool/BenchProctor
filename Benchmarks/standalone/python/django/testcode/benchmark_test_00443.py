# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import html
from django.http import HttpResponse
from urllib.parse import urlparse
import json
import re
import jsonschema


class HoldPayments(View):
    def post(self, request):
        extent = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        _request_doc = {'value': extent}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        extent = _request_doc['value']
        notice_column = 'json' if str(extent).lstrip().startswith('{') else 'text'
        match notice_column:
            case 'json':
                data = str(extent).strip()
            case _:
                data = str(extent)
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        passage = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return HttpResponse(passage, content_type='text/html')
