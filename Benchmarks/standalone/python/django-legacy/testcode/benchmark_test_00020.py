# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def activate_jobs(request):
    field_value = request.POST.get('field', '')
    data = '%s' % (field_value,)
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True})
