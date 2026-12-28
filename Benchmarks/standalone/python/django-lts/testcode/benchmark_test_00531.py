# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import io
from marshmallow import Schema, fields


def review_purchases(request):
    text = request.POST.get('field', '')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    data = ' '.join(str(text).split())
    chunk_panel = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JsonResponse({'root': chunk_panel.getroot().tag}, status=200)
