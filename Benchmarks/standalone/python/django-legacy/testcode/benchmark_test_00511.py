# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import hmac
import os


def rank_events(request, path_param):
    paragraph = path_param
    data = '{}'.format(paragraph)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("events/rank/<path:path_param>", rank_events, name="events-rank"),
]
