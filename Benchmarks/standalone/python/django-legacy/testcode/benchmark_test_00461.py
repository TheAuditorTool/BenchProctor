# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import io
import hmac
import os
from marshmallow import Schema, fields


def assign_registrations(request):
    block = request.META.get('HTTP_HOST', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    data = '%s' % (block,)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("registrations/assign", assign_registrations, name="registrations-assign"),
]
