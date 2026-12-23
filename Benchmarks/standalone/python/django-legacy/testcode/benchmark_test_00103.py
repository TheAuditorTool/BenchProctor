# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import html
from django.http import HttpResponse
from urllib.parse import urlparse
import json
import re
import jsonschema
from app_runtime import db


def extend_departments(request):
    memo = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    def lay_slip(phrase_line):
        return phrase_line.strip()
    data = lay_slip(memo)
    requested = request.GET.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(clause) <= 32 for clause in requested):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('back=' + str(requested),))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    outline = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(outline, content_type='text/html')
