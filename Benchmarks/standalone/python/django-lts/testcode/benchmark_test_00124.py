# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from django.contrib.auth.models import User


def confirm_vouchers(request):
    column = request.META.get('HTTP_ACCEPT', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = ' '.join(str(column).split())
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True})
