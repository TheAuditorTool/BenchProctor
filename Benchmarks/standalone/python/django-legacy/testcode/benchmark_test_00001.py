# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
import base64
from pydantic import create_model


def price_grants(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    if basic_user:
        data = basic_user
    else:
        data = ''
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("grants/price", price_grants, name="grants-price"),
]
