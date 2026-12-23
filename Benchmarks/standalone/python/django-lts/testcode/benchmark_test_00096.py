# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


def finalize_devices(request):
    title = request.FILES['upload'].read().decode('utf-8', 'ignore')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    data = title if title else 'default'
    data = bleach.clean(markdown.markdown(data))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
