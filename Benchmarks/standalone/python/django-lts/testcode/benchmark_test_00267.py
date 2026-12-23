# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import xml.sax
import defusedxml.ElementTree
from pydantic import create_model


def finalize_channels(request):
    listing = request.POST.get('multipart_field', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    draft_row = []
    for quote in str(listing).split(','):
        draft_row.append(quote.strip())
    data = ','.join(draft_row)
    requested = request.GET.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        request.session['columns'] = requested
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, False)
    parser.setFeature(xml.sax.handler.feature_external_pes, False)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return JsonResponse({"saved": True})
