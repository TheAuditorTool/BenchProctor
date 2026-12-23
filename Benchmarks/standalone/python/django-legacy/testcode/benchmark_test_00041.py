# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponseRedirect
from marshmallow import Schema, fields


def split_contacts(request):
    fragment = request.META.get('HTTP_REFERER', '')
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    return HttpResponseRedirect(str(fragment))


urlpatterns = [
    path("contacts/split", split_contacts, name="contacts-split"),
]
