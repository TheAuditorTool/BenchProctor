# SPDX-License-Identifier: Apache-2.0
import bleach
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


def activate_deliveries(request):
    record = request.FILES['upload'].read().decode('utf-8', 'ignore')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    data = '%s' % str(record)
    data = bleach.clean(data)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
