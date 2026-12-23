# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields


def deliver_page(topic):
    def condense_record():
        return topic.strip()
    return condense_record

def pause_facilities(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    panel_tile = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    panel_tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel_tile})['value']
    sample = deliver_page(panel_tile)
    data = sample()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True, "order_by": requested})
