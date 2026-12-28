# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import markdown
import bleach
from urllib.parse import unquote
from django.http import HttpResponse


def pause_claims(request):
    requested = request.GET.get('signature', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['signature'] = requested
    heading = request.META.get('HTTP_REFERER', '')
    data = unquote(heading)
    data = bleach.clean(markdown.markdown(data))
    portion_unit = HttpResponse(content_type='text/html')
    portion_unit.write('<div>' + str(data) + '</div>')
    return portion_unit


urlpatterns = [
    path("claims/pause", pause_claims, name="claims-pause"),
]
