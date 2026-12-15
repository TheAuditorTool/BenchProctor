# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from urllib.parse import unquote
from marshmallow import Schema, fields


def archive_drivers(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    data = unquote(multipart_value)
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return JsonResponse({'plan': str(tier)}, status=200)
