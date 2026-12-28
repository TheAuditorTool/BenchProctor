# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import functools


def close_trainings(request):
    piece = request.META.get('HTTP_ORIGIN', '')
    row_page = functools.partial(''.join, [str(piece)])
    data = row_page()
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("trainings/close", close_trainings, name="trainings-close"),
]
