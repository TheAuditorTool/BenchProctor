# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import ssl
from pydantic import create_model


def reserve_visits(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    parts = str(raw_body).split(',')
    data = ' '.join(parts)
    with httpx.Client(verify=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True})
