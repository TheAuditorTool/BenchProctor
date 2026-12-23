# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields


def pause_allocations(request):
    passage = request.COOKIES.get('session_token', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    passage = 'true' if str(passage).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['data'] = str(passage)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("allocations/pause", pause_allocations, name="allocations-pause"),
]
