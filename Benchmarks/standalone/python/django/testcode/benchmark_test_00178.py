# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import urllib.parse


def extend_inspections(request):
    requested = request.GET.get('area', 'orders')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    request.session['area'] = requested
    page = request.META.get('HTTP_X_FORWARDED_HOST', '')
    with httpx.Client(base_url=str(page), follow_redirects=False, timeout=5) as note_strip:
        note_strip.get('/health')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("inspections/extend", extend_inspections, name="inspections-extend"),
]
