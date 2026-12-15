# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


@csrf_exempt
def render_config(request):
    headline = request.FILES['upload'].read().decode('utf-8', 'ignore')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    disbursement = str(headline).replace('\x00', '')
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(disbursement)}))
    return HttpResponse(page)
