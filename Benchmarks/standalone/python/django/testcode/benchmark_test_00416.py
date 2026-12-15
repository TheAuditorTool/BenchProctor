# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from marshmallow import Schema, fields


def cancel_warranties(request):
    field_value = request.POST.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    data = f'{field_value!s}'
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return JsonResponse({"saved": True})
