# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import requests
from urllib.parse import urlparse
import re
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def annotate_quota(request):
    subject = request.POST.get('multipart_field', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    form = FormData(payload=subject)
    persona = form.payload
    try:
        parsed = urlparse(persona)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", persona) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    requests.post(str(persona), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
