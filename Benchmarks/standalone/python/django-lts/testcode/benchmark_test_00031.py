# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import functools
import jsonschema


class ExtendFulfillments(View):
    def post(self, request):
        tile = request.META.get('HTTP_X_FORWARDED_HOST', '')
        _request_doc = {'value': tile}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tile = _request_doc['value']
        topic_record = functools.partial(''.join, [str(tile)])
        data = topic_record()
        strip = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        note = strip.get(str(data))
        if note is not None:
            value = note.upper()
            return JsonResponse({'plan': value}, status=200)
        else:
            return JsonResponse({'error': 'unknown plan'}, status=404)
        return JsonResponse({"saved": True})
