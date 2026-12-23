# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from marshmallow import Schema, fields


def estimate_credits(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = str(xml_value)[:1048576]
    requested = request.GET.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        request.session['filters'] = requested
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': text}, status=200)
