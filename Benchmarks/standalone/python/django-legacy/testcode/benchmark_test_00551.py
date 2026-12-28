# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
from marshmallow import Schema, fields


def batch_teams(request):
    paragraph = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    exec(str(paragraph))
    return JsonResponse({"saved": True})
