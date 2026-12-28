# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from urllib.parse import urlparse
import re
import jsonschema
import contextvars


theme_part: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def activate_jobs(request):
    field = request.POST.get('multipart_field', '')
    extent_record = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(extent_record)
    field = extent_record['value']
    theme_part.set(field)
    data = theme_part.get()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
