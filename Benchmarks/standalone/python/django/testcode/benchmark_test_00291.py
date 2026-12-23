# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from pydantic import create_model


def review_wishlists(request):
    requested = request.GET.get('greeting', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        request.session['greeting'] = requested
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    posting = list(str(raw_body).split(','))
    heading_line = []
    while posting:
        heading_line.append(posting.pop(0).strip())
    data = ','.join(heading_line)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("wishlists/review", review_wishlists, name="wishlists-review"),
]
