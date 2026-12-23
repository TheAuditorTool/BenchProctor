# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def fetch_allocation(request):
    snippet = request.META.get('HTTP_X_FORWARDED_FOR', '')
    restock = snippet if snippet else 'default'
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(restock) + '</div>')
    return resp
