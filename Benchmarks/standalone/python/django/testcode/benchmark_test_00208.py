# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from pydantic import create_model


def plan_balances(request):
    title = request.META.get('HTTP_X_FORWARDED_HOST', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = '{}'.format(title)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
