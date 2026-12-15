# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib import messages
import json


def split_venues(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = '%s' % (graphql_var,)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)


urlpatterns = [
    path("venues/split", split_venues, name="venues-split"),
]
