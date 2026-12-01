# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import xml.sax


def BenchmarkTest00059(request):
    raw_body = request.body.decode('utf-8')
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(raw_body)))
    return JsonResponse({"saved": True})
