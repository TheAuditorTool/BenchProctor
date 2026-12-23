# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
from django.template import Template, Context
import re
from marshmallow import Schema, fields


@csrf_exempt
def render_ledger(request):
    paragraph = request.FILES['upload'].read().decode('utf-8', 'ignore')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    parts = str(paragraph).split(',')
    tagline = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(tagline)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(tagline)}))
    return HttpResponse(page)
