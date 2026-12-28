# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
from marshmallow import Schema, fields


def publish_reviews(request):
    chunk = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    tile_field = 'json' if str(chunk).lstrip().startswith('{') else 'text'
    match tile_field:
        case 'json':
            data = str(chunk).strip()
        case _:
            data = str(chunk)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    remark = compile(str(data), '<rule>', 'exec')
    exec(remark)
    return JsonResponse({"saved": True})
