# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import jsonschema


def price_menus(request):
    slot = request.FILES['upload'].read().decode('utf-8', 'ignore')
    section_line = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(section_line)
    slot = section_line['value']
    def gather_entry(strip):
        yield strip
    data = next(gather_entry(slot))
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JsonResponse({'found': bool(matches)}, status=200)
