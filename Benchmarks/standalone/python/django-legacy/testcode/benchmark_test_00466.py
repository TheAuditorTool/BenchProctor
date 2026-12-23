# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree


def reserve_proposals(request):
    posting = request.META.get('HTTP_ACCEPT', '')
    arrange_part = lambda phrase_field: phrase_field.strip()
    data = arrange_part(posting)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JsonResponse({'found': bool(matches)}, status=200)
