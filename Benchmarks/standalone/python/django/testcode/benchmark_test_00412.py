# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def batch_locations(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    def normalize(value):
        return value.strip()
    data = normalize(upload_text)
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True})
