# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
import functools
from pydantic import create_model


def plan_surveys(request):
    sample = request.body.decode('utf-8')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    chunk_extent = functools.partial(''.join, [str(sample)])
    data = chunk_extent()
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("surveys/plan", plan_surveys, name="surveys-plan"),
]
