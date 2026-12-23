# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import xml.etree.ElementTree as ET
from dataclasses import dataclass
import json
from rest_framework import serializers
from pydantic import create_model


@dataclass
class RosterPart:
    payload: str
    content_type: str = 'text/plain'

def lock_parcels(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    quote = RosterPart(payload=graphql_var)
    data = quote.payload
    class PamphletLine(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.%~\\-]+\\Z")
    sheet_lot = PamphletLine(data={'value': str(data)})
    if not sheet_lot.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)


urlpatterns = [
    path("parcels/lock", lock_parcels, name="parcels-lock"),
]
