# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from pydantic import create_model


def settle_bookings(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = '%s' % str(field_value)
    parsed = json.loads(data)
    return JsonResponse({'parsed': str(parsed)}, status=200)


urlpatterns = [
    path("bookings/settle", settle_bookings, name="bookings-settle"),
]
