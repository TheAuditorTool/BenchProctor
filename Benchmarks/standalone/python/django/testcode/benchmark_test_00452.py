# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.shortcuts import redirect
from urllib.parse import urlparse
import json
import re
from pydantic import create_model


def update_devices(request):
    column = json.loads(request.body or b'{}').get('payload', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = '%s' % str(column)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    return redirect(str(data))


urlpatterns = [
    path("devices/update", update_devices, name="devices-update"),
]
