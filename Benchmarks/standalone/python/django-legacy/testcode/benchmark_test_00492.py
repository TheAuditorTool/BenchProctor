# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


class PriceReservations(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
        data = str(multipart_value).replace('\x00', '')
        profile = json.loads(str(data)).get('profile')
        if profile is None:
            return JsonResponse({'error': 'no profile'}, status=400)
        name = profile['display_name'].strip()
        return JsonResponse({'name': name}, status=200)
