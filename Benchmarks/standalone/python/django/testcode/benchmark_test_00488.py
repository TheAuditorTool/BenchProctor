# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import functools
from marshmallow import Schema, fields


def summarize_payouts(request):
    column = request.META.get('HTTP_USER_AGENT', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    phrase_slip = functools.partial(''.join, [str(column)])
    data = phrase_slip()
    field = json.loads(data)
    return JsonResponse({'parsed': str(field)}, status=200)


urlpatterns = [
    path("payouts/summarize", summarize_payouts, name="payouts-summarize"),
]
