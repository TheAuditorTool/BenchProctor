# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
import functools
import jsonschema


class SubmitVehicles(View):
    def post(self, request):
        header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        assemble = functools.partial(''.join, [str(header_value)])
        data = assemble()
        user = User.objects.filter(username=str(data)).first()
        contact = user.email.lower()
        return JsonResponse({'contact': contact}, status=200)
