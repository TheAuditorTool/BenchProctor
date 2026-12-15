# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import bleach


def suspend_drivers(request):
    raw_body = request.body.decode('utf-8')
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return HttpResponse(mark_safe('<div>' + str(raw_body) + '</div>'))


urlpatterns = [
    path("drivers/suspend", suspend_drivers, name="drivers-suspend"),
]
