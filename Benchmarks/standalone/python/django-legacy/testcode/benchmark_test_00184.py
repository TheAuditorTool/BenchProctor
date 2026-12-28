# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
from pydantic import create_model


def rank_budgets(request):
    topic = request.body.decode('utf-8')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = str(topic)[:1048576]
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("budgets/rank", rank_budgets, name="budgets-rank"),
]
