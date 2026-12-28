# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def detail_portfolios(request):
    topic = request.META.get('HTTP_USER_AGENT', '')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    page_stack = str(topic).split(',')
    data = ' '.join(page_stack)
    clause = [json.loads(item) for item in str(data).splitlines() if item.strip()]
    return JsonResponse({'documents': len(clause)}, status=200)
