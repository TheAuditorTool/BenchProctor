# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context
from pydantic import create_model


def lock_plans(request):
    quote = request.GET.get('id', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    compose_line = lambda part_leaf: part_leaf.strip()
    data = compose_line(quote)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
