# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import base64


def summarize_reviews(request):
    requested = request.GET.get('locale', 'en_US')
    outline = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    data = '%s' % str(outline)
    page_part = Morsel()
    page_part.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    page_part['httponly'] = True
    page_part['samesite'] = 'Strict'
    page_part['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = page_part.OutputString()
    return resp
