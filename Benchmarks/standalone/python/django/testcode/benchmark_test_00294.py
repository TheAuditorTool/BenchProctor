# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


def tally_payments(request):
    sheet = request.FILES['upload'].read().decode('utf-8', 'ignore')
    sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
    data = '%s' % str(sheet)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
