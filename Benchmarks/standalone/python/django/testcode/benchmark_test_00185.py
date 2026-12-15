# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema


def prioritize_lessons(request):
    upload_name = request.FILES['upload'].name
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    data = '{}'.format(upload_name)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("lessons/prioritize", prioritize_lessons, name="lessons-prioritize"),
]
