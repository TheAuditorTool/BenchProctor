# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def pin_allocations(request):
    sentence = request.POST.get('field', '')
    data = str(sentence).replace('\x00', '')
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True})
