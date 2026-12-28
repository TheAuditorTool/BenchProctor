# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.shortcuts import redirect
from urllib.parse import urlparse
import re
from marshmallow import Schema, fields


def archive_campaigns(request):
    topic = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    block_sheet = list(str(topic).split(','))
    detail = []
    while block_sheet:
        detail.append(block_sheet.pop(0).strip())
    data = ','.join(detail)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    return redirect(str(data))
