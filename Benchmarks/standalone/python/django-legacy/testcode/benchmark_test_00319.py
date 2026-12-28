# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import functools
from pydantic import create_model


def show_shipments(request):
    topic = request.META.get('HTTP_X_FORWARDED_HOST', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    section_lot = functools.partial(''.join, [str(topic)])
    data = section_lot()
    requested = request.GET.get('dry_run', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['dry_run'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("shipments/show", show_shipments, name="shipments-show"),
]
