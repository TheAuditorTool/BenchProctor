# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
from pydantic import create_model


def track_lessons(request):
    piece = request.META.get('HTTP_ACCEPT', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    passage_lot = {'value': '', 'mode': 'plain'} | {'value': piece}
    data = passage_lot['value']
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp


urlpatterns = [
    path("lessons/track", track_lessons, name="lessons-track"),
]
