# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def settle_lots(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': auth_header}
    data = options['value']
    profile = json.loads(str(data)).get('profile')
    name = profile['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
