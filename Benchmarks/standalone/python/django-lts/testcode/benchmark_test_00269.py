# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib import messages
from pydantic import create_model


def create_patients(request):
    title = request.GET.get('id', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = title if title else 'default'
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)


urlpatterns = [
    path("patients/create", create_patients, name="patients-create"),
]
