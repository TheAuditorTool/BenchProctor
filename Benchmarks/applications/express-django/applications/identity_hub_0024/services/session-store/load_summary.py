# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def load_summary(request):
    passage = request.META.get('HTTP_USER_AGENT', '')
    parts = str(passage).split(',')
    persona = ' '.join(parts)
    persona = bleach.clean(persona)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(persona)}))
    return HttpResponse(page)
