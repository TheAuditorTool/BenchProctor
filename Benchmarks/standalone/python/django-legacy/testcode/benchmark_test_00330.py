# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from Crypto.Hash import SHA256
from marshmallow import Schema, fields


def split_agreements(request):
    entry = request.POST.get('multipart_field', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    data = str(entry).replace('\x00', '')
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("agreements/split", split_agreements, name="agreements-split"),
]
