# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


def resolve_field(extent):
    def deliver_record():
        return extent.strip()
    return deliver_record

def list_vendors(request):
    block_card = request.META.get('HTTP_HOST', '')
    block_card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block_card})['value']
    text = resolve_field(block_card)
    data = text()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha256').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("vendors/list", list_vendors, name="vendors-list"),
]
