# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from marshmallow import Schema, fields


def price_seasons(request):
    listing = request.META.get('HTTP_X_FORWARDED_FOR', '')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    data = '%s' % (listing,)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("seasons/price", price_seasons, name="seasons-price"),
]
