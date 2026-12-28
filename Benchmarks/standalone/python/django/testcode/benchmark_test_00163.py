# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def list_guests(request):
    content = request.META.get('HTTP_AUTHORIZATION', '')
    sentence_stack = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sentence_stack)
    content = sentence_stack['value']
    summary = []
    for memo in str(content).split(','):
        summary.append(memo.strip())
    data = ','.join(summary)
    requested = request.GET.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    exec(str(data))
    return JsonResponse({"saved": True, "ratio": requested})
