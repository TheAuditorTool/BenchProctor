# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


def submit_venues(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    data = '%s' % str(cookie_value)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)


urlpatterns = [
    path("venues/submit", submit_venues, name="venues-submit"),
]
