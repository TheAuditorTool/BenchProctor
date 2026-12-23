# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from django.contrib.auth.models import User


class ReassignProposals(View):
    def post(self, request):
        listing = request.GET.get('id', '')
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        data = '{}'.format(listing)
        if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        snapshot_block = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
        return JsonResponse({'matches': snapshot_block}, status=200)
