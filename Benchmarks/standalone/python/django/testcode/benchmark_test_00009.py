# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import jsonschema


def duplicate_contacts(request):
    segment = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = ','.join(map(str.strip, str(segment).split(',')))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
