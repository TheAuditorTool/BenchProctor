# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from django.contrib.auth.models import User


def prioritize_campaigns(request):
    slot = request.COOKIES.get('session_token', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    portion_lot = []
    for listing in str(slot).split(','):
        portion_lot.append(listing.strip())
    data = ','.join(portion_lot)
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})
