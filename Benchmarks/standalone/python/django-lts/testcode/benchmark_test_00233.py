# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import xml.sax
import defusedxml.sax


def BenchmarkTest00233(request):
    field_value = request.POST.get('field', '')
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(field_value)))
    return JsonResponse({"saved": True})
