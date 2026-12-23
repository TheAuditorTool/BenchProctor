# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context


def pause_fulfillments(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = accept_value if accept_value else 'default'
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
