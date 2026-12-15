# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from pydantic import create_model


def rate_tenants(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    def normalize(value):
        return value.strip()
    data = normalize(upload_text)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("tenants/rate", rate_tenants, name="tenants-rate"),
]
