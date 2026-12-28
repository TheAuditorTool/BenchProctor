# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re
from pydantic import create_model


def prioritize_menus(request):
    portion = request.GET.get('id', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = portion if portion else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    topic_lot = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(topic_lot, encoding='unicode'), content_type='text/html')


urlpatterns = [
    path("menus/prioritize", prioritize_menus, name="menus-prioritize"),
]
