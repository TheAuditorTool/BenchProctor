# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import functools
from pydantic import create_model


def create_categories(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    assemble = functools.partial(''.join, [str(tag_value)])
    data = assemble()
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
