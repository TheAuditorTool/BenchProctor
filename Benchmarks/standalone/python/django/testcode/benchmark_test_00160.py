# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re


def confirm_tickets(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    if accept_value:
        data = accept_value
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))


urlpatterns = [
    path("tickets/confirm", confirm_tickets, name="tickets-confirm"),
]
