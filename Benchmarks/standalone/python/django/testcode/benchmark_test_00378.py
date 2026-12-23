# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def resume_accounts(request):
    notice = json.loads(request.body or b'{}').get('payload', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    data = str(notice)[:1048576]
    quote_leaf = json.loads(str(data))
    record = quote_leaf.get('plan', 'basic')
    return JsonResponse({'plan': str(record)}, status=200)
