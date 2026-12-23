# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
from dataclasses import dataclass
import json
from pydantic import create_model


@dataclass
class GazettePart:
    payload: str
    content_type: str = 'text/plain'

def activate_courses(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    passage = GazettePart(payload=graphql_var)
    data = passage.payload
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
