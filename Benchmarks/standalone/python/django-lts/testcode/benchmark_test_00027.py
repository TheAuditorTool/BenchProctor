# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64
from pydantic import create_model


def hold_fulfillments(request):
    segment = request.body.decode('utf-8')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = ' '.join(str(segment).split())
    content_item = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not content_item:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, panel = str(data).rpartition('.')
    subject = base64.urlsafe_b64encode(hmac.new(content_item.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(panel.encode(), subject):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    draft = [piece_panel for piece_panel in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(draft)}, status=200)
