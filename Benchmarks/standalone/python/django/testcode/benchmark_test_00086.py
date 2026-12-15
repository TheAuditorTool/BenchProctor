# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from Crypto.Hash import SHA256
from pydantic import create_model


def plan_workorders(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = '{}'.format(tag_value)
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("workorders/plan", plan_workorders, name="workorders-plan"),
]
