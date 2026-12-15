# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from marshmallow import Schema, fields


def batch_positions(request):
    field_value = request.POST.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(field_value).encode())
    text = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': text}, status=200)
