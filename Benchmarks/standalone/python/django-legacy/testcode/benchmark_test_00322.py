# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
from marshmallow import Schema, fields


def recast_lot(heading):
    def gather_panel():
        return heading.strip()
    return gather_panel

def list_fulfillments(request):
    tile_unit = request.META.get('HTTP_HOST', '')
    tile_unit = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile_unit})['value']
    block = recast_lot(tile_unit)
    data = block()
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
