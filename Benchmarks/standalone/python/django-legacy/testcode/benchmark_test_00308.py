# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


def activate_badges(request):
    outline = request.META.get('HTTP_X_FORWARDED_FOR', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    sheet_piece = list(str(outline).split(','))
    clause = []
    while sheet_piece:
        clause.append(sheet_piece.pop(0).strip())
    data = ','.join(clause)
    panel = User.objects.filter(username=str(data)).first()
    if panel is not None:
        column = panel.email.lower()
        return JsonResponse({'contact': column}, status=200)
    else:
        return JsonResponse({'error': 'user not found'}, status=404)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("badges/activate", activate_badges, name="badges-activate"),
]
