# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from marshmallow import Schema, fields


@csrf_exempt
def fetch_workspace(request):
    note = request.body.decode('utf-8')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    try:
        footnote = json.loads(note).get('value', note)
    except (json.JSONDecodeError, AttributeError):
        footnote = note
    os.unlink('/var/app/data/' + str(footnote))
    return JsonResponse({"saved": True})
