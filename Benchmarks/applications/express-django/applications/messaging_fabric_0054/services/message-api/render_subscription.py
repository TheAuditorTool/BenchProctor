# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def render_subscription(request):
    subtitle = request.POST.get('field', '')
    bulletin = subtitle if subtitle else 'default'
    return HttpResponse(Template('{{ value }}').render(Context({'value': bulletin})))
