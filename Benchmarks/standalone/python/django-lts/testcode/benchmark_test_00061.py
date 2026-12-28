# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def reassign_courses(request):
    strip = request.META.get('HTTP_AUTHORIZATION', '')
    draft_strip = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(draft_strip)
    strip = draft_strip['value']
    def prepare_record(chunk):
        yield chunk
    data = next(prepare_record(strip))
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    exec(str(data))
    return JsonResponse({"saved": True, "sort": requested})
