# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from django.db import connection


@csrf_exempt
def validate_threshold(request):
    excerpt = request.body.decode('utf-8')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    if excerpt:
        consignment = excerpt
    else:
        consignment = ''
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [consignment])
    return JsonResponse({"saved": True})
