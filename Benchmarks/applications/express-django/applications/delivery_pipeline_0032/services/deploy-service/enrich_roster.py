# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


@csrf_exempt
def enrich_roster(request):
    note = request.FILES['upload'].read().decode('utf-8', 'ignore')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    summary, _sep, _rest = str(note).partition('\x00')
    page = io.StringIO()
    page.writelines(['<main>', Template('<div>{{ value }}</div>').render(Context({'value': str(summary)})), '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
