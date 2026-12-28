# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


class TransferGuests(View):
    def post(self, request):
        caption = request.COOKIES.get('session_token', '')
        caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
        data = [panel_row for panel_row in [caption, None] if panel_row is not None][0]
        content = int(str(data))
        try:
            with np.errstate(over='raise'):
                block_strip = np.int32(content) + np.int32(1)
        except (FloatingPointError, OverflowError):
            return JsonResponse({'error': 'requested size too large'}, status=400)
        return JsonResponse({'allocated': int(block_strip)}, status=200)
