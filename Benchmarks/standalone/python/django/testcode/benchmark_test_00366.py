# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re


def show_assets(request):
    title = request.body.decode('utf-8')
    fragment_part = 'json' if str(title).lstrip().startswith('{') else 'text'
    match fragment_part:
        case 'json':
            data = str(title).strip()
        case _:
            data = str(title)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
