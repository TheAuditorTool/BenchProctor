# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json
import re


@csrf_exempt
def compact_record(request):
    heading = json.loads(request.body or b'{}').get('payload', '')
    excerpt = '%s' % (heading,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(excerpt)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    snippet = excerpt
    return HttpResponse(mark_safe('<div>' + str(snippet) + '</div>'))
