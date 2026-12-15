# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import json


def cancel_agreements(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = [item for item in [graphql_var, None] if item is not None][0]
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("agreements/cancel", cancel_agreements, name="agreements-cancel"),
]
