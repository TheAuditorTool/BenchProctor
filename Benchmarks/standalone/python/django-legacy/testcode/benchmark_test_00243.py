# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


def schedule_itineraries(request):
    memo = request.body.decode('utf-8')
    if not re.fullmatch("^(asc|desc|name|created)$", str(memo)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page_stack = lxml.html.fragment_fromstring('<div>' + str(memo) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(page_stack, encoding='unicode'), content_type='text/html')


urlpatterns = [
    path("itineraries/schedule", schedule_itineraries, name="itineraries-schedule"),
]
