# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import shutil
import base64
import io
import jsonschema


class ConfirmShipments(View):
    def post(self, request):
        paragraph = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        _request_doc = {'value': paragraph}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        paragraph = _request_doc['value']
        listing_sheet = io.StringIO()
        listing_sheet.write(str(paragraph))
        data = listing_sheet.getvalue()
        snapshot = shutil.which(str(data))
        name = snapshot.rsplit('/', 1)[-1]
        return JsonResponse({'tool': name}, status=200)
