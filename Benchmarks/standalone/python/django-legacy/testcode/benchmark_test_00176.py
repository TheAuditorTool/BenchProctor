# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


def pause_pickups(request):
    section_part = request.META.get('HTTP_USER_AGENT', '')
    arrange_lot = lambda item: item.strip()
    data = arrange_lot(section_part)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(caption, encoding='unicode'), content_type='text/html')


urlpatterns = [
    path("pickups/pause", pause_pickups, name="pickups-pause"),
]
