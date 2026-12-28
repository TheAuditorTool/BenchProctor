# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re
from pydantic import create_model


def reschedule_prices(request):
    column = request.FILES['upload'].read().decode('utf-8', 'ignore')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = '{}'.format(column)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    listing_group = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    listing_group.close()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("prices/reschedule", reschedule_prices, name="prices-reschedule"),
]
