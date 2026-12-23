# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
import jsonschema


def publish_suppliers(request):
    caption = request.POST.get('field', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    data = str(caption).replace('\x00', '')
    record_batch = User.objects.filter(username=str(data)).first()
    fragment = record_batch.email.lower()
    return JsonResponse({'contact': fragment}, status=200)
