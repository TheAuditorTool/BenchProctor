# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def rank_wishlists(request):
    outline = request.META.get('HTTP_AUTHORIZATION', '')
    outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
    if outline:
        data = outline
    else:
        data = ''
    record_card = json.loads(str(data)).get('profile')
    name = record_card['display_name'].strip()
    return JsonResponse({'name': name}, status=200)


urlpatterns = [
    path("wishlists/rank", rank_wishlists, name="wishlists-rank"),
]
