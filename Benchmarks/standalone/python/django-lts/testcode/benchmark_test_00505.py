# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from marshmallow import Schema, fields


def pin_portfolios(request):
    cell = request.body.decode('utf-8')
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    if cell:
        data = cell
    else:
        data = ''
    parser = defusedxml.ElementTree.DefusedXMLParser()
    parser.feed(str(data).encode())
    topic_lot = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': topic_lot}, status=200)
