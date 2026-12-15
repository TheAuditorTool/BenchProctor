# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def review_listings(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = f'{path_value!s}'
    documents = [json.loads(line) for line in str(data).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)
