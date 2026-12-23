# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse
from dataclasses import dataclass
import json
from pydantic import create_model


@dataclass
class ScrollBatch:
    payload: str
    content_type: str = 'text/plain'

def rate_pickups(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    quote = ScrollBatch(payload=json_value)
    data = quote.payload
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as listing_page:
        listing_page.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return JsonResponse({"saved": True})
