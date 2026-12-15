# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def archive_trips(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '%s' % (path_value,)
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
