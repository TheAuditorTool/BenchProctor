# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


def reopen_departments(request):
    piece = request.META.get('HTTP_X_FORWARDED_FOR', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    quote_group = list(str(piece).split(','))
    column = []
    while quote_group:
        column.append(quote_group.pop(0).strip())
    data = ','.join(column)
    portion = User.objects.filter(username=str(data)).first()
    panel = portion.email.lower()
    return JsonResponse({'contact': panel}, status=200)


urlpatterns = [
    path("departments/reopen", reopen_departments, name="departments-reopen"),
]
