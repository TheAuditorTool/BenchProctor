# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from pydantic import create_model


def prioritize_portfolios(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    chunk = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = chunk['value']
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for record_sheet, element in parser.read_events())
    return JsonResponse({'text': text}, status=200)


urlpatterns = [
    path("portfolios/prioritize", prioritize_portfolios, name="portfolios-prioritize"),
]
