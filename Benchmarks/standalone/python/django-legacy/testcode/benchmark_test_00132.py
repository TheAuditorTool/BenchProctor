# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel


def split_reviews(request):
    listing = request.body.decode('utf-8')
    data = listing.decode('utf-8', 'ignore') if isinstance(listing, bytes) else listing
    requested = request.GET.get('tab', 'summary')
    morsel = Morsel()
    morsel.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = morsel.OutputString()
    return resp


urlpatterns = [
    path("reviews/split", split_reviews, name="reviews-split"),
]
