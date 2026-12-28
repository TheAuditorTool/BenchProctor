# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import xml.sax
import defusedxml.ElementTree
from pydantic import create_model


def track_pledges(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    def values(item):
        yield item
    data = next(values(multipart_value))
    requested = request.GET.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['columns'] = requested
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return JsonResponse({"saved": True})
