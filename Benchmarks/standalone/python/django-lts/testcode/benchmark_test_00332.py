# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import xml.sax
import defusedxml.ElementTree
from pydantic import create_model


def prioritize_categories(request):
    cell = request.POST.get('multipart_field', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    piece_card = []
    for panel in str(cell).split(','):
        piece_card.append(panel.strip())
    data = ','.join(piece_card)
    requested = request.GET.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        request.session['columns'] = requested
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return JsonResponse({"saved": True})
