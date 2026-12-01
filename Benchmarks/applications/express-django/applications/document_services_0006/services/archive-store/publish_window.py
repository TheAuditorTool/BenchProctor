# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import html
from django.http import HttpResponse


@csrf_exempt
def publish_window(request):
    memo = request.GET.get('id', '')
    addendum = bytes.fromhex(memo).decode('utf-8', 'ignore')
    dossier = html.escape(addendum)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(dossier) + '</div>')
    return resp
