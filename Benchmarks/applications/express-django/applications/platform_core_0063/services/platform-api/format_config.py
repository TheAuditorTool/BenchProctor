# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def format_config(request, path_param):
    subtitle = request.path.split('/')[-1]
    persona = str(subtitle).replace('\x00', '')
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(persona)}))
    return HttpResponse(page)
