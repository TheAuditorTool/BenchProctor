# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv
import jsonschema
from pydantic import Field, ValidationError, create_model


class UnlockGuests(View):
    def post(self, request):
        accept_value = request.META.get('HTTP_ACCEPT', '')
        _request_doc = {'value': accept_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        accept_value = _request_doc['value']
        data = '%s' % (accept_value,)
        page = request.GET.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return JsonResponse({"saved": True, "page": page})
