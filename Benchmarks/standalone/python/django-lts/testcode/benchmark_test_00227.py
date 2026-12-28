# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields


def lock_pickups(request):
    outline = request.FILES['upload'].read().decode('utf-8', 'ignore')
    outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
    data = str(outline).replace('\x00', '')
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
