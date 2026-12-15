# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from pathlib import Path
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def tally_projects(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    _request_value.set(accept_value)
    data = _request_value.get()
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("projects/tally", tally_projects, name="projects-tally"),
]
