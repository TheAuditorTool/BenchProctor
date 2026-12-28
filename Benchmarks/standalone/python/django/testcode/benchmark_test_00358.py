# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
from marshmallow import Schema, fields


def price_listings(request):
    content = request.FILES['upload'].read().decode('utf-8', 'ignore')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = '{}'.format(content)
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
