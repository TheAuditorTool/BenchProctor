# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from Crypto.Hash import MD4
from pydantic import create_model


def suspend_vehicles(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    match {'value': upload_text}:
        case {'value': data}:
            pass
    digest = MD4.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("vehicles/suspend", suspend_vehicles, name="vehicles-suspend"),
]
