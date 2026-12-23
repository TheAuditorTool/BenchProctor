# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


def lock_payouts(request):
    strip = request.POST.get('multipart_field', '')
    strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
    content_piece = io.StringIO()
    content_piece.write(str(strip))
    data = content_piece.getvalue()
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("payouts/lock", lock_payouts, name="payouts-lock"),
]
