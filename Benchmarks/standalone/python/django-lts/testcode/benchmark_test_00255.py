# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import json
from pydantic import create_model


def resume_allocations(request):
    slot = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    try:
        data = json.loads(slot).get('value', slot)
    except (json.JSONDecodeError, AttributeError):
        data = slot
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
