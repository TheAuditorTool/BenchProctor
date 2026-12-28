# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import json
from pydantic import create_model


def track_devices(request):
    piece = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    try:
        data = json.loads(piece).get('value', piece)
    except (json.JSONDecodeError, AttributeError):
        data = piece
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
