# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from marshmallow import Schema, fields
import contextvars


lineup_leaf: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def plan_courses(request):
    text = request.META.get('HTTP_ACCEPT', '')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    lineup_leaf.set(text)
    data = lineup_leaf.get()
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
