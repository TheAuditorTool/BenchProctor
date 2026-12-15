# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.shortcuts import redirect
from pydantic import create_model


def merge_badges(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = str(field_value)[:1048576]
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return redirect(str(processed))


urlpatterns = [
    path("badges/merge", merge_badges, name="badges-merge"),
]
