# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


def reopen_campaigns(request):
    fragment = request.FILES['upload'].read().decode('utf-8', 'ignore')
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    data = fragment if fragment else 'default'
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
