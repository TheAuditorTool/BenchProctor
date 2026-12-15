# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import jsonschema


def prioritize_plans(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(raw_body)
    User.objects.filter(id__in=RawSQL('SELECT id FROM auth_user WHERE id = %s', [data])).first()
    return JsonResponse({"saved": True})
