# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import lxml.html
from django.http import HttpResponse
import bleach


def prioritize_benefits(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = '%s' % str(accept_value)
    requested = request.GET.get('signature', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['signature'] = requested
    segment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(segment, encoding='unicode'), content_type='text/html')


urlpatterns = [
    path("benefits/prioritize", prioritize_benefits, name="benefits-prioritize"),
]
