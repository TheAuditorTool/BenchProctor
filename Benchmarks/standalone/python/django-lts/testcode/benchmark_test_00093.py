# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context


def resume_itineraries(request):
    note = request.META.get('HTTP_USER_AGENT', '')
    if note:
        data = note
    else:
        data = ''
    data = str(data).replace("<script", "")
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
