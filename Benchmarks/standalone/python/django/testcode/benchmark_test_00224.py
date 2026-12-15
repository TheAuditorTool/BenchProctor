# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel


def batch_facilities(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    parts = []
    for token in str(accept_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    morsel = Morsel()
    morsel.set('__Secure-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp['Set-Cookie'] = morsel.OutputString()
    return resp


urlpatterns = [
    path("facilities/batch", batch_facilities, name="facilities-batch"),
]
