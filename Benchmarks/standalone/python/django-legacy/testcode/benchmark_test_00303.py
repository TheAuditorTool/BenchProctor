# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel


def prioritize_terms(request):
    listing = request.body.decode('utf-8')
    data = listing.decode('utf-8', 'ignore') if isinstance(listing, bytes) else listing
    requested = request.GET.get('tab', 'summary')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = morsel.OutputString()
    return resp
