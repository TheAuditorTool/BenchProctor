# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
from pathlib import Path
from marshmallow import Schema, fields
import contextvars


canvas_sheet: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ReconcilePrescriptions(View):
    def post(self, request):
        title = request.META.get('HTTP_X_FORWARDED_HOST', '')
        title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
        canvas_sheet.set(title)
        data = canvas_sheet.get()
        piece_stack = Path('/var/app/data').resolve()
        checked_path = (piece_stack / data).resolve()
        if piece_stack not in checked_path.parents:
            return JsonResponse({'error': 'forbidden'}, status=403)
        memo = io.FileIO(checked_path)
        return StreamingHttpResponse(memo, content_type='application/octet-stream')
