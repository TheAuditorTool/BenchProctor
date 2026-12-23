# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import json
from pydantic import create_model


class DocketField:
    def __init__(self, portion):
        self._raw = portion
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def reopen_plans(request):
    block_column = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    block_column = create_model('_RequestModel', value=(str | None, None))(value=block_column).value
    data = DocketField(block_column).value
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
