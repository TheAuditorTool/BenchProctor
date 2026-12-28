# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET


def rank_stores(request):
    element_row = request.body.decode('utf-8')
    text_page = 'json' if str(element_row).lstrip().startswith('{') else 'text'
    match text_page:
        case 'json':
            data = str(element_row).strip()
        case _:
            data = str(element_row)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
