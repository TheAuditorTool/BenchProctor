# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import io
from marshmallow import Schema, fields


def duplicate_packages(request):
    posting = request.POST.get('field', '')
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    data = ' '.join(str(posting).split())
    card_extent = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return JsonResponse({'root': card_extent.getroot().tag}, status=200)


urlpatterns = [
    path("packages/duplicate", duplicate_packages, name="packages-duplicate"),
]
