# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from marshmallow import Schema, fields


def create_stores(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = ' '.join(str(xml_value).split())
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    entry = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': entry}, status=200)
