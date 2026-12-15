# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


def estimate_addresses(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
    data = str(forwarded_ip)[:1048576]
    parsed = yaml.safe_load(data)
    return JsonResponse({'parsed': str(parsed)}, status=200)


urlpatterns = [
    path("addresses/estimate", estimate_addresses, name="addresses-estimate"),
]
