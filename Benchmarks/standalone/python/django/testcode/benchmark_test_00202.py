# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


def notify_carriers(request):
    snapshot = request.body.decode('utf-8')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    data = str(snapshot)[:1048576]
    card_panel = User.objects.filter(username=str(data)).first()
    if card_panel is not None:
        section = card_panel.email.lower()
        return JsonResponse({'contact': section}, status=200)
    else:
        return JsonResponse({'error': 'user not found'}, status=404)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("carriers/notify", notify_carriers, name="carriers-notify"),
]
