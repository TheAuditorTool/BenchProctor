# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL


def archive_fleets(request):
    entry = request.FILES['upload'].read().decode('utf-8', 'ignore')
    field_panel = str(entry).split(',')
    data = ' '.join(field_panel)
    User.objects.filter(id__in=RawSQL('SELECT id FROM "' + str(data).replace('"', '""') + '"', [])).first()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("fleets/archive", archive_fleets, name="fleets-archive"),
]
