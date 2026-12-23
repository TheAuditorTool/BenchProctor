# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from rest_framework import serializers
from pydantic import create_model


def price_programs(request):
    requested = request.GET.get('page', '1')
    class BookletUnit(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.#%]+\\Z")
    cell = BookletUnit(data={'value': str(requested)})
    if not cell.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['page'] = requested
    section_group = request.COOKIES.get('session_token', '')
    section_group = create_model('_RequestModel', value=(str | None, None))(value=section_group).value
    match {'value': section_group}:
        case {'value': data}:
            pass
    class BookletUnit(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.#%]+\\Z")
    cell = BookletUnit(data={'value': str(data)})
    if not cell.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return JsonResponse({"saved": True})
