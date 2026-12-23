# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import re
from pydantic import create_model


def suspend_teams(request):
    chunk = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = '%s' % (chunk,)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("teams/suspend", suspend_teams, name="teams-suspend"),
]
