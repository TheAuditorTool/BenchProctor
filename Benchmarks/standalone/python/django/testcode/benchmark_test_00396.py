# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def extend_workorders(request):
    draft = json.loads(request.body or b'{}').get('payload', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    rework_record = lambda subject_item: subject_item.strip()
    data = rework_record(draft)
    extent = json.loads(str(data))
    fragment = extent.get('plan', 'basic')
    return JsonResponse({'plan': str(fragment)}, status=200)
