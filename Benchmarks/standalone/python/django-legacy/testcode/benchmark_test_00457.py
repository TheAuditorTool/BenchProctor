# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import os
import hashlib
import hmac
import base64
import jsonschema


def list_quotes(request):
    strip = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip = _request_doc['value']
    data = '%s' % (strip,)
    outline_column = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not outline_column:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, topic = str(data).rpartition('.')
    paragraph = base64.urlsafe_b64encode(hmac.new(outline_column.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(topic.encode(), paragraph):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    item = [note_group for note_group in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(item)}, status=200)
