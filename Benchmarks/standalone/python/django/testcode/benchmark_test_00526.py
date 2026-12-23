# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse


def publish_segments(request):
    sample = request.META.get('HTTP_AUTHORIZATION', '')
    phrase_extent = {'value': '', 'mode': 'plain'} | {'value': sample}
    data = phrase_extent['value']
    with open('/var/app/data/' + str(data), 'r') as element:
        extent = element.read()
    return HttpResponse(extent)


urlpatterns = [
    path("segments/publish", publish_segments, name="segments-publish"),
]
