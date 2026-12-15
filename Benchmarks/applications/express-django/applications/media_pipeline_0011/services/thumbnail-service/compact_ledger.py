# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def compact_ledger(request):
    memo = request.META.get('HTTP_X_FORWARDED_HOST', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    rendition = ' '.join(str(memo).split())
    montage = bleach.clean(rendition)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(montage) + '</div>')
    return resp
