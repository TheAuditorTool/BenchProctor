# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from urllib.parse import urlparse
from django.http import HttpResponse
import json
import re
import io
from pydantic import create_model


def prioritize_payouts(request):
    excerpt_line = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    excerpt_line = create_model('_RequestModel', value=(str | None, None))(value=excerpt_line).value
    field_leaf = io.StringIO()
    field_leaf.write(str(excerpt_line))
    data = field_leaf.getvalue()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
