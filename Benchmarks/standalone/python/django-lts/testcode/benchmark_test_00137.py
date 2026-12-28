# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
from marshmallow import Schema, fields


class ReopenRefunds(View):
    def post(self, request):
        listing = request.META.get('HTTP_USER_AGENT', '')
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        data = '{}'.format(listing)
        User.objects.filter(id=data).first()
        return JsonResponse({"saved": True})
