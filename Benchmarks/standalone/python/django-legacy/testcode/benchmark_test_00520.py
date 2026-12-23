# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import json
import re
from pydantic import create_model


class BulletinSlip:
    def __init__(self, text):
        self._raw = text
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def reserve_menus(request):
    part_page = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    part_page = create_model('_RequestModel', value=(str | None, None))(value=part_page).value
    data = BulletinSlip(part_page).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
