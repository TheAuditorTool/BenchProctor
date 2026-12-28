# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import re
from pydantic import create_model


def reassign_balances(request):
    panel = request.META.get('HTTP_X_FORWARDED_HOST', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    data = f'{panel!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("balances/reassign", reassign_balances, name="balances-reassign"),
]
