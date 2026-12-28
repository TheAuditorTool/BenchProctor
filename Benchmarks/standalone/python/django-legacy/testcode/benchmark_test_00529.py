# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from django.template import Template, Context


def reconcile_positions(request):
    raw_body = request.body.decode('utf-8')
    data = '%s' % (raw_body,)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
