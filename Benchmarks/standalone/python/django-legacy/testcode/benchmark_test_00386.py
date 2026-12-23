# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse
from urllib.parse import urlparse
import re
from marshmallow import Schema, fields


def tally_milestones(request, path_param):
    content = path_param
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    try:
        parsed = urlparse(content)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", content) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as part_sheet:
        part_sheet.sendto(b'ping', (urllib.parse.urlparse(str(content)).hostname, 80))
    return JsonResponse({"saved": True})
