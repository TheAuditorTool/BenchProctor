# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from marshmallow import Schema, fields


def reassign_plans(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = f'{xml_value!s}'
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return JsonResponse({"saved": True})
