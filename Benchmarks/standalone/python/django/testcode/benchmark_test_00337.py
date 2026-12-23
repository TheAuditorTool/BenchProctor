# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
import jsonschema


def activate_clinics(request):
    topic = request.META.get('HTTP_ORIGIN', '')
    draft_stack = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(draft_stack)
    topic = draft_stack['value']
    item = {'value': '', 'mode': 'plain'} | {'value': topic}
    data = item['value']
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
