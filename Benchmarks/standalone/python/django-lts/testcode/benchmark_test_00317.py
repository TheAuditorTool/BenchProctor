# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree


def detail_invoices(request):
    clause = request.body.decode('utf-8')
    def rework_entry(passage_item):
        return passage_item.strip()
    data = rework_entry(clause)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JsonResponse({'found': bool(matches)}, status=200)
