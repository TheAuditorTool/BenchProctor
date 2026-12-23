# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL


def plan_allocations(request):
    note = request.FILES['upload'].read().decode('utf-8', 'ignore')
    data, summary_leaf, paragraph = str(note).partition('\x00')
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
    return JsonResponse({"saved": True})
