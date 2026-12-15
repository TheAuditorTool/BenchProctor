# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


@csrf_exempt
def reconcile_quota(request):
    subject = request.META.get('HTTP_USER_AGENT', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    persona, _sep, _rest = str(subject).partition('\x00')
    documents = [json.loads(line) for line in str(persona).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)
