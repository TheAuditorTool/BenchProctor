# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from django.contrib.auth.models import User


def reserve_timesheets(request):
    excerpt = json.loads(request.body or b'{}').get('payload', '')
    row_leaf = []
    for part in str(excerpt).split(','):
        row_leaf.append(part.strip())
    data = ','.join(row_leaf)
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("timesheets/reserve", reserve_timesheets, name="timesheets-reserve"),
]
