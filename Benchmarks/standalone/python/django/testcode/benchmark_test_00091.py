# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import re
import jsonschema


class ReviewShipments(View):
    def post(self, request):
        requested = request.GET.get('manifest', 'config.json')
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        request.session['manifest'] = requested
        listing_slip = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': listing_slip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        listing_slip = _request_doc['value']
        data = '{}'.format(listing_slip)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        os.unlink('/var/app/data/' + str(data))
        return JsonResponse({"saved": True})
