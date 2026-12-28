# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re
from marshmallow import Schema, fields


def price_prices(request):
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['zoom'] = requested
    entry = request.GET.get('id', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(entry)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(entry) + "']")
    return JsonResponse({'found': node is not None}, status=200)
