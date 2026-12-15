# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from django.contrib.auth.models import User


def review_guests(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = '%s' % str(json_value)
    User.objects.extra(where=['id = %s'], params=[data]).first()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("guests/review", review_guests, name="guests-review"),
]
