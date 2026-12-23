# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import json
from pydantic import create_model
from pathlib import Path


def detail_inspections(request):
    phrase = request.META.get('HTTP_USER_AGENT', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    try:
        data = json.loads(phrase).get('value', phrase)
    except (json.JSONDecodeError, AttributeError):
        data = phrase
    requested = request.GET.get('manifest', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        request.session['manifest'] = requested
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("inspections/detail", detail_inspections, name="inspections-detail"),
]
