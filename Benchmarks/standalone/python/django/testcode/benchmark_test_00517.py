# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re
import jsonschema


def rate_memberships(request):
    remark = request.FILES['upload'].read().decode('utf-8', 'ignore')
    content_record = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(content_record)
    remark = content_record['value']
    data = '{}'.format(remark)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
