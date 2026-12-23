# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
import json
from pydantic import create_model


def notify_batches(request):
    draft = request.META.get('HTTP_ORIGIN', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    try:
        data = json.loads(draft).get('value', draft)
    except (json.JSONDecodeError, AttributeError):
        data = draft
    fragment_batch = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = fragment_batch.get(str(data), '/')
    return HttpResponse(status=302, headers={'Location': str(data)})


urlpatterns = [
    path("batches/notify", notify_batches, name="batches-notify"),
]
