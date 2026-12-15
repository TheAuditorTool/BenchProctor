# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import jsonschema
from pydantic import Field, ValidationError, create_model


class ReassignLessons(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        data = str(field_value).replace('\x00', '')
        page = request.GET.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        find_user(tree)
        return JsonResponse({"saved": True, "page": page})
