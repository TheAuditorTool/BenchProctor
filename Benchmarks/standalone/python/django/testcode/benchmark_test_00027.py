# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import jsonschema


def reassign_customers(request):
    listing = request.FILES['upload'].read().decode('utf-8', 'ignore')
    part_entry = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(part_entry)
    listing = part_entry['value']
    data = '{}'.format(listing)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
