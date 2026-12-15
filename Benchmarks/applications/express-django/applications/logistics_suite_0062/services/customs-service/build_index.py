# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields


@csrf_exempt
def build_index(request):
    tagline = request.META.get('HTTP_X_FORWARDED_HOST', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    kind = 'json' if str(tagline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            parcel = str(tagline).strip()
        case _:
            parcel = str(tagline)
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = parcel
    os.unlink('/var/app/data/' + str(consignment))
    return JsonResponse({"saved": True})
