# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context
import json


def detail_reservations(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = json_value if json_value else 'default'
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
