# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os


def review_wishlists(request):
    slot = request.COOKIES.get('session_token', '')
    element_row = []
    for outline in str(slot).split(','):
        element_row.append(outline.strip())
    data = ','.join(element_row)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("wishlists/review", review_wishlists, name="wishlists-review"),
]
