# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


def reopen_rosters(request):
    column = request.META.get('HTTP_ORIGIN', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    def arrange_panel(value):
        return value.strip()
    data = arrange_panel(column)
    entry_unit = User.objects.filter(username=str(data)).first()
    piece = getattr(entry_unit, 'email', '').lower()
    return JsonResponse({'contact': piece}, status=200)


urlpatterns = [
    path("rosters/reopen", reopen_rosters, name="rosters-reopen"),
]
