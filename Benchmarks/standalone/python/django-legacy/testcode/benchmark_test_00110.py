# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def BenchmarkTest00110(request):
    upload_name = request.FILES['upload'].name
    data = str(upload_name).replace('\x00', '')
    User.objects.extra(where=['id = %s'], params=[data]).first()
    return JsonResponse({"saved": True})
