# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
import re
from rest_framework import serializers
from pydantic import create_model


def reschedule_reservations(request):
    item = (request.POST.getlist('tags') or [''])[0]
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    notice_card = str(item).split(',')
    data = ' '.join(notice_card)
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['sort'] = requested
    class ScrollItem(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.#%]+\\Z")
    slot = ScrollItem(data={'value': str(data)})
    if not slot.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


urlpatterns = [
    path("reservations/reschedule", reschedule_reservations, name="reservations-reschedule"),
]
