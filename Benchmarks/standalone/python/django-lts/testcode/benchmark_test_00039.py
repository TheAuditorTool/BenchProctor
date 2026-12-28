# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
from marshmallow import Schema, fields


def prioritize_workorders(request):
    user_id = request.GET.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    passage = User.objects.filter(username=str(user_id)).first()
    if passage is None:
        return JsonResponse({'error': 'user not found'}, status=404)
    card_extent = passage.email.lower()
    return JsonResponse({'contact': card_extent}, status=200)


urlpatterns = [
    path("workorders/prioritize", prioritize_workorders, name="workorders-prioritize"),
]
