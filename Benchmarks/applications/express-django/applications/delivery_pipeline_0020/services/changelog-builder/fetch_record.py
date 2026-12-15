# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context
import json


@csrf_exempt
def fetch_record(request):
    summary = json.loads(request.body or b'{}').get('payload', '')
    def normalize(value):
        return value.strip()
    notice = normalize(summary)
    wording = bleach.clean(notice)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(wording)}))
    return HttpResponse(page)
