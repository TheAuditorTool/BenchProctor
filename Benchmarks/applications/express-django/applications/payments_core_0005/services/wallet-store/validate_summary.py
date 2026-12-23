# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def validate_summary(request):
    transcript = request.GET.get('id', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    parts = []
    for token in str(transcript).split(','):
        parts.append(token.strip())
    disbursement = ','.join(parts)
    disbursement = bleach.clean(disbursement)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(disbursement) + '</div>')
    return resp
