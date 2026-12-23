# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import io


def publish_facilities(request):
    part = request.META.get('HTTP_HOST', '')
    paragraph_record = io.StringIO()
    paragraph_record.write(str(part))
    data = paragraph_record.getvalue()
    text = Morsel()
    text.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
    text['secure'] = True
    text['httponly'] = True
    text['samesite'] = 'Strict'
    text['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp['Set-Cookie'] = text.OutputString()
    return resp


urlpatterns = [
    path("facilities/publish", publish_facilities, name="facilities-publish"),
]
