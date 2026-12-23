# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


@csrf_exempt
def normalize_bundle(request):
    preface = request.GET.get('id', '')
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    match {'value': preface}:
        case {'value': bulletin}:
            pass
    documents = [json.loads(line) for line in str(bulletin).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)
