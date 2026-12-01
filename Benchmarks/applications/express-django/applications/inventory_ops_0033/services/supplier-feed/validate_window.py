# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def validate_window(request):
    citation = request.COOKIES.get('session_token', '')
    backorder = citation if citation else 'default'
    restock = bleach.clean(backorder)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(restock)}))
    return HttpResponse(page)
