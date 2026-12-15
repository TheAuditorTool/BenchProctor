# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import io
from django.http import HttpResponse


def extend_locations(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = bytes.fromhex(header_value).decode('utf-8', 'ignore')
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')


urlpatterns = [
    path("locations/extend", extend_locations, name="locations-extend"),
]
