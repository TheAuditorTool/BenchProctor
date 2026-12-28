# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import bleach
import json


@csrf_exempt
def audit_summary(request):
    wording = json.loads(request.body or b'{}').get('payload', '')
    handshake = str(wording).replace('\x00', '')
    handshake = bleach.clean(handshake)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(handshake) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
