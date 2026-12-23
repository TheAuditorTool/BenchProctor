# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
from urllib.parse import urlparse
import json
import re
from pydantic import create_model


def track_proposals(request):
    outline = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = [sheet_part for sheet_part in [outline, None] if sheet_part is not None][0]
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp


urlpatterns = [
    path("proposals/track", track_proposals, name="proposals-track"),
]
