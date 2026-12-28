# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree


def reserve_tours(request):
    slot = request.META.get('HTTP_REFERER', '')
    data = str(slot).replace('\x00', '')
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
