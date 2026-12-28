# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import jsonschema


def unlock_timesheets(request):
    sentence = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    data = ' '.join(str(sentence).split())
    draft_page = [piece for piece in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(draft_page)}, status=200)
