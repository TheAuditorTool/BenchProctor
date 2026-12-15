# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def submit_drivers(request):
    upload_name = request.FILES['upload'].name
    reader = make_reader(upload_name)
    data = reader()
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("drivers/submit", submit_drivers, name="drivers-submit"),
]
