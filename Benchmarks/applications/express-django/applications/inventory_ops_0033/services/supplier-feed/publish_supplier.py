# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def publish_supplier(request):
    citation = request.POST.get('field', '')
    strip_value = lambda v: v.strip()
    backorder = strip_value(citation)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(backorder)}))
    return HttpResponse(page)
