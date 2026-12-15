# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
import bleach
from marshmallow import Schema, fields


@csrf_exempt
def load_policy(request):
    headline = request.COOKIES.get('session_token', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    ledger, _sep, _rest = str(headline).partition('\x00')
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(ledger)}))
    return HttpResponse(page)
