# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import json
from pydantic import create_model


def activate_wishlists(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data, _sep, _rest = str(json_value).partition('\x00')
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return JsonResponse({'text': text}, status=200)


urlpatterns = [
    path("wishlists/activate", activate_wishlists, name="wishlists-activate"),
]
