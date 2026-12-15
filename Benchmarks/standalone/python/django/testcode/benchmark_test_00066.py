# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL


def hold_carriers(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    if upload_text:
        data = upload_text
    else:
        data = ''
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("carriers/hold", hold_carriers, name="carriers-hold"),
]
