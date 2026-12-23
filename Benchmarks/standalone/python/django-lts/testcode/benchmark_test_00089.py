# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import jsonschema


class ShowOrders(View):
    def post(self, request):
        phrase = request.META.get('HTTP_ORIGIN', '')
        piece_page = {'value': phrase}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(piece_page)
        phrase = piece_page['value']
        data = ' '.join(str(phrase).split())
        digest = hashlib.new('md5', str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
