# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context
import json


@csrf_exempt
def map_field(request):
    notice = json.loads(request.body or b'{}').get("integrations_payload", "")
    paragraph = bleach.clean(notice)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(paragraph)}))
    return HttpResponse(page)
