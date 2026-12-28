# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
import jsonschema


class SplitFulfillments(View):
    def post(self, request):
        snapshot = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        quote_row = {'value': snapshot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(quote_row)
        snapshot = quote_row['value']
        data = [paragraph for paragraph in [snapshot, None] if paragraph is not None][0]
        encoded_session = urllib.parse.quote(str(data), safe='')
        return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
