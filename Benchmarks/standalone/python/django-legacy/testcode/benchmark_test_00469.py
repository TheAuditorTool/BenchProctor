# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


def track_pledges(request):
    paragraph = request.META.get('HTTP_USER_AGENT', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    section_unit = str(paragraph).split(',')
    data = ' '.join(section_unit)
    record = [topic for topic in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(record)}, status=200)
