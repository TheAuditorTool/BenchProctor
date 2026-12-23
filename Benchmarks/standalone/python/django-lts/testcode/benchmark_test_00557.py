# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import jsonschema


def lock_seasons(request):
    draft = request.META.get('HTTP_ORIGIN', '')
    excerpt_line = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(excerpt_line)
    draft = excerpt_line['value']
    data = ' '.join(str(draft).split())
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
