# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def estimate_ratings(request):
    page = (request.POST.getlist('tags') or [''])[0]
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = '%s' % (page,)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
