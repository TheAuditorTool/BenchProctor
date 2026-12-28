# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from marshmallow import Schema, fields
import contextvars


canvas_sheet: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class PlanCarriers(View):
    def post(self, request):
        subject = request.GET.get('id', '')
        subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
        canvas_sheet.set(subject)
        data = canvas_sheet.get()
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        note_column = base64.b64decode(str(data))
        sheet = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(note_column)
        return JsonResponse({'length': len(sheet)}, status=200)
