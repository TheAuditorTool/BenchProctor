# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def archive_tenants(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': json_value})['value']
    data = ','.join(map(str.strip, str(json_value).split(',')))
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
