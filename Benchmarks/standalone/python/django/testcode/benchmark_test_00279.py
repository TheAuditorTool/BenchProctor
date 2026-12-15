# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


def show_menus(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})
