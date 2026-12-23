# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from pydantic import create_model


def resume_deliveries(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    sheet = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = sheet['value']
    parser = etree.XMLPullParser(events=('end',), resolve_entities=False, no_network=True, load_dtd=False)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for section_piece, element in parser.read_events())
    return JsonResponse({'text': text}, status=200)
