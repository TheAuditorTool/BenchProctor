# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import io


def update_tours(request):
    note_leaf = request.META.get('HTTP_HOST', '')
    part = io.StringIO()
    part.write(str(note_leaf))
    data = part.getvalue()
    outline = Morsel()
    outline.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    outline['httponly'] = True
    outline['samesite'] = 'Strict'
    outline['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp['Set-Cookie'] = outline.OutputString()
    return resp
