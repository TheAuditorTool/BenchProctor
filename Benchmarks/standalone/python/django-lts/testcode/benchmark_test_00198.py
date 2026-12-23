# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess


def transfer_estimates(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = str(cookie_value).replace('\x00', '')
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("estimates/transfer", transfer_estimates, name="estimates-transfer"),
]
