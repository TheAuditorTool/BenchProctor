# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def list_inspections(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    parts = []
    for token in str(tag_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    subprocess.call(['echo', data], shell=False)
    return JsonResponse({"saved": True})
