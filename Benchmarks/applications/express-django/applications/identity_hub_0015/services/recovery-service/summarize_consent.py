# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from marshmallow import Schema, fields


@csrf_exempt
def summarize_consent(request):
    citation = request.COOKIES.get('session_token', '')
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    persona = ' '.join(str(citation).split())
    preface = bleach.clean(persona)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(preface) + '</div>')
    return resp
