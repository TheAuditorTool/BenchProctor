# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields


def create_listings(request):
    caption = request.META.get('HTTP_AUTHORIZATION', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    with open('output.csv', 'a') as fh:
        fh.write(str(caption) + ',data\n')
    return JsonResponse({"saved": True})
