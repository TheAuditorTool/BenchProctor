# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields


def approve_grants(request):
    listing = request.COOKIES.get('session_token', '')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    request.session['data'] = str(listing)
    return JsonResponse({"saved": True})
