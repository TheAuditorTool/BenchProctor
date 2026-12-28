# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context


def approve_appointments(request):
    passage = request.META.get('HTTP_USER_AGENT', '')
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    data = str(data).replace("<script", "")
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
