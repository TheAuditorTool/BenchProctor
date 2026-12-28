# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
import jsonschema


def review_discounts(request):
    passage = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data, chunk_leaf, panel = str(passage).partition('\x00')
    topic = User.objects.filter(username=str(data)).first()
    heading = topic.email.lower()
    return JsonResponse({'contact': heading}, status=200)
