# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import json
from marshmallow import Schema, fields


def reassign_warranties(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    kind = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(nested_value).strip()
        case _:
            data = str(nested_value)
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
