# SPDX-License-Identifier: Apache-2.0
import bleach
from django.http import HttpResponse
from django.template import Template, Context


def pin_bids(request):
    raw_body = request.body.decode('utf-8')
    data = '%s' % (raw_body,)
    data = bleach.clean(data)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
