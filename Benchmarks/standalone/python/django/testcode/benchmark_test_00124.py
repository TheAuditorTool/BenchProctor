# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponseRedirect
from urllib.parse import urlparse
from dataclasses import dataclass
import json
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def BenchmarkTest00124(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    form = FormData(payload=json_value)
    data = form.payload
    parsed = urlparse(data)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", data) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    target_url = data
    return HttpResponseRedirect(str(target_url))
