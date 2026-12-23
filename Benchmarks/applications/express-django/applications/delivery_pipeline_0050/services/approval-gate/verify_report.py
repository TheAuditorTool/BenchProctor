# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def verify_report(request):
    headline = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    blurb = bytes.fromhex(headline).decode('utf-8', 'ignore')
    blurb = bleach.clean(blurb)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(blurb)}))
    return HttpResponse(page)
