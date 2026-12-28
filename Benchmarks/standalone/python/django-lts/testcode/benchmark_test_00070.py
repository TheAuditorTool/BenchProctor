# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from pydantic import create_model


def activate_loans(request):
    requested = request.GET.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['expand'] = requested
    panel = request.META.get('HTTP_X_FORWARDED_HOST', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(panel) + '"]')
    matches = find_user(tree)
    return JsonResponse({'found': bool(matches)}, status=200)
