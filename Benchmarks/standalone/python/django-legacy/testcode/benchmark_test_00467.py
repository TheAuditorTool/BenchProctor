# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


def duplicate_rewards(request):
    memo = request.GET.get('id', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    data = '%s' % (memo,)
    remark_line = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not remark_line:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, slot = str(data).rpartition('.')
    tile = base64.urlsafe_b64encode(hmac.new(remark_line.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(slot.encode(), tile):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    element = [topic_batch for topic_batch in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(element)}, status=200)
