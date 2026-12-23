# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.utils.safestring import mark_safe
from django.http import HttpResponse


def resume_vehicles(request):
    note = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = ' '.join(str(note).split())
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))


urlpatterns = [
    path("vehicles/resume", resume_vehicles, name="vehicles-resume"),
]
