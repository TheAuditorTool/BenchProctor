# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponseRedirect
from urllib.parse import urlparse
import base64
import re
from marshmallow import Schema, fields


def publish_shipments(request):
    panel_strip = request.META.get('HTTP_AUTHORIZATION', '')
    panel_strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel_strip})['value']
    data = base64.b64decode(panel_strip).decode('utf-8', 'ignore')
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    return HttpResponseRedirect(str(data))
