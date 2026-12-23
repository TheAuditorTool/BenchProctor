# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from urllib.parse import urlparse
from django.http import HttpResponse
import re
from pydantic import create_model


def reassign_tours(request):
    page = request.POST.get('field', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = ' '.join(str(page).split())
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp


urlpatterns = [
    path("tours/reassign", reassign_tours, name="tours-reassign"),
]
