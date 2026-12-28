# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.fernet import Fernet
from marshmallow import Schema, fields
import contextvars


agenda_line: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def extend_bookings(request):
    sheet = request.GET.get('id', '')
    sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
    agenda_line.set(sheet)
    data = agenda_line.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    memo_stack = base64.b64decode(str(data))
    subject = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(memo_stack))
    return JsonResponse({'length': len(subject)}, status=200)
