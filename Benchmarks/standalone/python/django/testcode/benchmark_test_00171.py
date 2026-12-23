# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from Crypto.Hash import SHA256
from marshmallow import Schema, fields


def show_receipts(request):
    page = request.META.get('HTTP_USER_AGENT', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    match {'value': page}:
        case {'value': data}:
            pass
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("receipts/show", show_receipts, name="receipts-show"),
]
