# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import functools
import jsonschema


def schedule_lessons(request):
    note = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    chunk_leaf = functools.partial(''.join, [str(note)])
    data = chunk_leaf()
    snapshot = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    phrase = snapshot.get(str(data))
    value = phrase.upper()
    return JsonResponse({'plan': value}, status=200)
