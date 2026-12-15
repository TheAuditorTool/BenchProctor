# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import re
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


@csrf_exempt
def export_record(request):
    quotation = request.COOKIES.get('session_token', '')
    quotation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quotation})['value']
    remittance = base64.b64decode(quotation).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", remittance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    dunning = remittance
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(dunning)}))
    return HttpResponse(page)
