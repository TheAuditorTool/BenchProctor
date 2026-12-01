# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def reconcile_ledger(request):
    paragraph = request.META.get('HTTP_USER_AGENT', '')
    strip_value = lambda v: v.strip()
    backorder = strip_value(paragraph)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(backorder) + '</div>')
    return resp
