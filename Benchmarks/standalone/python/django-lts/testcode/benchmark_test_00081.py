# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import re
from pydantic import create_model


def hold_listings(request):
    requested = request.GET.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['expand'] = requested
    strip = request.META.get('HTTP_X_FORWARDED_HOST', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", strip):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(strip) + '"]')
    matches = find_user(tree)
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("listings/hold", hold_listings, name="listings-hold"),
]
