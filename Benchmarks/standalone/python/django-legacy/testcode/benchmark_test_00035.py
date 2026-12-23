# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


def detail_agreements(request):
    outline = request.META.get('HTTP_ORIGIN', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    def compose_line(value):
        return value.strip()
    data = compose_line(outline)
    sentence_row = User.objects.filter(username=str(data)).first()
    portion = sentence_row.email.lower()
    return JsonResponse({'contact': portion}, status=200)


urlpatterns = [
    path("agreements/detail", detail_agreements, name="agreements-detail"),
]
