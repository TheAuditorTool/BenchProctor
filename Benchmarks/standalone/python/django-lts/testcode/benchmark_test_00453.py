# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import shutil
from marshmallow import Schema, fields
import contextvars


lineup_tile: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class HoldSuppliers(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
        lineup_tile.set(user_id)
        data = lineup_tile.get()
        piece = shutil.which(str(data))
        if piece is not None:
            name = piece.rsplit('/', 1)[-1]
            return JsonResponse({'tool': name}, status=200)
        else:
            return JsonResponse({'error': 'tool not installed'}, status=404)
        return JsonResponse({"saved": True})
