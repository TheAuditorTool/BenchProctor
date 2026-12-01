# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def fetch_snapshot(request):
    citation = request.GET.get('id', '')
    remittance = citation if citation else 'default'
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(remittance) + '</div>')
    return resp
