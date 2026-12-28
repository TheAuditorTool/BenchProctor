# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse


def close_facilities(request):
    paragraph = request.body.decode('utf-8')
    data = '{}'.format(paragraph)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    return resp


urlpatterns = [
    path("facilities/close", close_facilities, name="facilities-close"),
]
