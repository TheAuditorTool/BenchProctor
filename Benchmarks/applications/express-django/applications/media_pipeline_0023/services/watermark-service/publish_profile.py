# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def publish_profile(request):
    quotation = request.COOKIES.get('session_token', '')
    if quotation:
        montage = quotation
    else:
        montage = ''
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(montage)}))
    return HttpResponse(page)
