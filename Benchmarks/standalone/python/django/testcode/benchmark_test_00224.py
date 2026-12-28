# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context
import json


def detail_seasons(request):
    sheet = json.loads(request.body or b'{}').get('payload', '')
    present_extent = lambda detail_part: detail_part.strip()
    data = present_extent(sheet)
    return HttpResponse(Template('{{ value }}').render(Context({'value': data})))
