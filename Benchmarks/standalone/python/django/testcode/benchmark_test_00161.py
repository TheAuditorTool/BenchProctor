# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import csv
from rest_framework import serializers
from pydantic import create_model


def duplicate_plans(request):
    requested = request.GET.get('page', '1')
    class LeafletStrip(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.#%]+\\Z")
    title = LeafletStrip(data={'value': str(requested)})
    if not title.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['page'] = requested
    memo_stack = request.COOKIES.get('session_token', '')
    memo_stack = create_model('_RequestModel', value=(str | None, None))(value=memo_stack).value
    match {'value': memo_stack}:
        case {'value': data}:
            pass
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("plans/duplicate", duplicate_plans, name="plans-duplicate"),
]
