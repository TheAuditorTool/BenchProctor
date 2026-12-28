# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from marshmallow import Schema, fields


def duplicate_receipts(request):
    paragraph = request.body.decode('utf-8')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    data = ' '.join(str(paragraph).split())
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    segment_field = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': segment_field}, status=200)
