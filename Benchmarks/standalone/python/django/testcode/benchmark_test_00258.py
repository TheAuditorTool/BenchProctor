# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
from pydantic import create_model


def notify_bids(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = '{}'.format(field_value)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("bids/notify", notify_bids, name="bids-notify"),
]
