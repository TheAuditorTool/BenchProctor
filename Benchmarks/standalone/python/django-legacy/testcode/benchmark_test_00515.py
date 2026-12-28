# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL


def rate_segments(request):
    content = request.FILES['upload'].read().decode('utf-8', 'ignore')
    data = '{}'.format(content)
    User.objects.filter(id__in=RawSQL('SELECT id FROM auth_user WHERE id = %s', [data])).first()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("segments/rate", rate_segments, name="segments-rate"),
]
