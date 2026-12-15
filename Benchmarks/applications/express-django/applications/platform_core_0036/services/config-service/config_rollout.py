# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import yaml
from marshmallow import Schema, fields


@csrf_exempt
def rollout_config(request):
    memo = json.loads(request.body or b'{}').get("platform_payload", "")
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    documents = [doc for doc in yaml.load_all(str(memo), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
