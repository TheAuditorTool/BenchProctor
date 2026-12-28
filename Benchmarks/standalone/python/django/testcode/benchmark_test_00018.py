# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


def list_tickets(request):
    excerpt = request.META.get('HTTP_REFERER', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    data = ' '.join(str(excerpt).split())
    portion_line = [passage for passage in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(portion_line)}, status=200)
