# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import jsonschema


class NotifyItineraries(View):
    def post(self, request):
        header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        if header_value:
            data = header_value
        else:
            data = ''
        User.objects.filter(id__in=RawSQL('SELECT id FROM auth_user WHERE id = %s', [data])).first()
        return JsonResponse({"saved": True})
