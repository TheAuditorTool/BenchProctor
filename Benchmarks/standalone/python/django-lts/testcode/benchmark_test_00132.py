# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


def transfer_refunds(request):
    tile = request.FILES['upload'].name
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    title_block = str(tile).split(',')
    data = ' '.join(title_block)
    entry = User.objects.filter(username=str(data)).first()
    if entry is None:
        return JsonResponse({'error': 'user not found'}, status=404)
    strip = entry.email.lower()
    return JsonResponse({'contact': strip}, status=200)


urlpatterns = [
    path("refunds/transfer", transfer_refunds, name="refunds-transfer"),
]
