# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse
from pydantic import create_model


def notify_suppliers(request):
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    strip_value = lambda v: v.strip()
    data = strip_value(user_id)
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
