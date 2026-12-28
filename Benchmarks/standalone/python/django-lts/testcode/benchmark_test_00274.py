# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import re
from pydantic import create_model


def lock_seasons(request):
    strip = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    match {'value': strip}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("seasons/lock", lock_seasons, name="seasons-lock"),
]
