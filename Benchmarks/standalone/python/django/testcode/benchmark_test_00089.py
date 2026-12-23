# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from Crypto.Hash import SHA3_256
from marshmallow import Schema, fields


def approve_badges(request):
    page = request.POST.get('multipart_field', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    topic_block = 'json' if str(page).lstrip().startswith('{') else 'text'
    match topic_block:
        case 'json':
            data = str(page).strip()
        case _:
            data = str(page)
    digest = SHA3_256.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("badges/approve", approve_badges, name="badges-approve"),
]
