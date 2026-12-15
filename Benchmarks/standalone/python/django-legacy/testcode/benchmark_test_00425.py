# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponseRedirect
import json
from pydantic import create_model


def reassign_subscriptions(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = str(nested_value).replace('\x00', '')
    return HttpResponseRedirect(str(data))


urlpatterns = [
    path("subscriptions/reassign", reassign_subscriptions, name="subscriptions-reassign"),
]
