# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


def create_stores(request):
    title = request.body.decode('utf-8')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    data = ' '.join(str(title).split())
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    strip_batch = ''.join(element.text or '' for part, element in parser.read_events())
    return JsonResponse({'text': strip_batch}, status=200)


urlpatterns = [
    path("stores/create", create_stores, name="stores-create"),
]
