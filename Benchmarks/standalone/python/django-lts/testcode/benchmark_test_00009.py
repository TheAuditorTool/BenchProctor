# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from Crypto.Hash import SHA256
import json
import jsonschema


class MergeWishlists(View):
    def post(self, request):
        summary = json.loads(request.body or b'{}').get('payload', '')
        block_stack = {'value': summary}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(block_stack)
        summary = block_stack['value']
        data = '%s' % str(summary)
        digest = SHA256.new(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
