# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hmac
import os
from pydantic import create_model


def reassign_kits(request):
    topic = request.body.decode('utf-8')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    match {'value': topic}:
        case {'value': data}:
            pass
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("kits/reassign", reassign_kits, name="kits-reassign"),
]
