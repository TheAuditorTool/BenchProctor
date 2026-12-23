# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
from django.template import Template, Context
import json


@csrf_exempt
def collect_manifest(request):
    passage = json.loads(request.body or b'{}').get('payload', '')
    if passage:
        persona = passage
    else:
        persona = ''
    page = io.StringIO()
    page.writelines(['<main>', Template('<div>{{ value }}</div>').render(Context({'value': str(persona)})), '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
