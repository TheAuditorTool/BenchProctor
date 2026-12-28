# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def transfer_deposits(request):
    phrase = request.POST.get('multipart_field', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    strip_line = []
    for card in str(phrase).split(','):
        strip_line.append(card.strip())
    data = ','.join(strip_line)
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    request.session['widgets'] = requested
    row = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), row)
    return JsonResponse({"saved": True})
