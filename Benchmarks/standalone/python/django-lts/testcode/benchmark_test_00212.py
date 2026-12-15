# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL


def extend_events(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    data = upload_text if upload_text else 'default'
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
    return JsonResponse({"saved": True})
