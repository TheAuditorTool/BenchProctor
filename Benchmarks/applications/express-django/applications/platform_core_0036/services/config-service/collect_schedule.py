# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def collect_schedule(request):
    blurb = request.body.decode('utf-8')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    handshake = blurb.decode('utf-8', 'ignore') if isinstance(blurb, bytes) else blurb
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': handshake, 'id': 1}])
    db_conn.commit()
    return JsonResponse({"saved": True})
