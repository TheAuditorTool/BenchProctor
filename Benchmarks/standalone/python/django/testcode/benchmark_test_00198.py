# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model


def prioritize_leases(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    parts = []
    for token in str(cookie_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    processed = target
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(processed)
    return resp


urlpatterns = [
    path("leases/prioritize", prioritize_leases, name="leases-prioritize"),
]
