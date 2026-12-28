# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from marshmallow import Schema, fields
import contextvars


assortment_lot: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def reopen_venues(request):
    user_id = request.GET.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    assortment_lot.set(user_id)
    data = assortment_lot.get()
    topic = shutil.which(str(data))
    name = topic.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
