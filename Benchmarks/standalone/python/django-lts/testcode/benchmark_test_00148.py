# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import shutil
import jsonschema


class ReserveAppointments(View):
    def post(self, request):
        phrase = request.META.get('HTTP_X_FORWARDED_HOST', '')
        _request_doc = {'value': phrase}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        phrase = _request_doc['value']
        data = '%s' % str(phrase)
        quote_tile = shutil.which(str(data))
        name = quote_tile.rsplit('/', 1)[-1]
        return JsonResponse({'tool': name}, status=200)
