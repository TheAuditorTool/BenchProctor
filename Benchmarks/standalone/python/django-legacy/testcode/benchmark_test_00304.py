# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
from marshmallow import Schema, fields


def close_segments(request):
    requested = request.GET.get('view', 'default')
    topic = request.META.get('HTTP_X_FORWARDED_HOST', '')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    data = '%s' % (topic,)
    remark_line = Morsel()
    remark_line.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    remark_line['httponly'] = True
    remark_line['samesite'] = 'Strict'
    remark_line['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = remark_line.OutputString()
    return resp


urlpatterns = [
    path("segments/close", close_segments, name="segments-close"),
]
