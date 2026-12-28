# SPDX-License-Identifier: Apache-2.0
import io
from django.http import StreamingHttpResponse
from marshmallow import Schema, fields
import contextvars


assortment_block: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def unlock_parcels(request):
    subject = request.META.get('HTTP_X_FORWARDED_HOST', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    assortment_block.set(subject)
    data = assortment_block.get()
    field_stack = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(field_stack, content_type='application/octet-stream')
