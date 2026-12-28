# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree


def reopen_fleets(request):
    panel = request.META.get('HTTP_REFERER', '')
    data = str(panel).replace('\x00', '')
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
