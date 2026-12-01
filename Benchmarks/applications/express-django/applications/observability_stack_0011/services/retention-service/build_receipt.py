# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def build_receipt(request):
    caption = request.META.get('HTTP_X_FORWARDED_FOR', '')
    gauge = str(caption).replace('\x00', '')
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(gauge)}))
    return HttpResponse(page)
