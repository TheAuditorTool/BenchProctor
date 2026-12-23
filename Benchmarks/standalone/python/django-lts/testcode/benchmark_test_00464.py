# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml


def reassign_campaigns(request):
    segment = request.FILES['upload'].name
    piece_tile = {'value': '', 'mode': 'plain'} | {'value': segment}
    data = piece_tile['value']
    extent = yaml.safe_load(data)
    return JsonResponse({'parsed': str(extent)}, status=200)


urlpatterns = [
    path("campaigns/reassign", reassign_campaigns, name="campaigns-reassign"),
]
