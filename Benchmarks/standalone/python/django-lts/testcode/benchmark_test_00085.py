# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
from pydantic import create_model


def cancel_credits(request):
    field = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    settle_part = lambda draft_strip: draft_strip.strip()
    data = settle_part(field)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("credits/cancel", cancel_credits, name="credits-cancel"),
]
