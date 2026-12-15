# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import FileResponse
import re
from marshmallow import Schema, fields


class RateRewards(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
        data = ' '.join(str(forwarded_host).split())
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        return FileResponse(open('/var/app/data/' + str(processed), 'rb'))
