# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import jsonschema


def activate_expenses(request):
    panel = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data, caption_entry, piece = str(panel).partition('\x00')
    notice = json.loads(str(data)).get('profile')
    name = notice['display_name'].strip()
    return JsonResponse({'name': name}, status=200)


urlpatterns = [
    path("expenses/activate", activate_expenses, name="expenses-activate"),
]
