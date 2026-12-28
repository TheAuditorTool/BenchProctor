# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import io
import json
from pydantic import create_model


def close_inspections(request):
    segment = json.loads(request.body or b'{}').get('payload', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    heading_part = {'value': '', 'mode': 'plain'} | {'value': segment}
    data = heading_part['value']
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JsonResponse({'root': doc.getroot().tag}, status=200)
