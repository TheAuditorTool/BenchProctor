# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from pydantic import create_model
from django.contrib.auth.models import User


def update_programs(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    data, _sep, _rest = str(forwarded_host).partition('\x00')
    User.objects.extra(where=['id = %s'], params=[data]).first()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("programs/update", update_programs, name="programs-update"),
]
