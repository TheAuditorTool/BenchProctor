# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from marshmallow import Schema, fields


class EstimateTrainings(View):
    def post(self, request):
        slot = request.META.get('HTTP_ACCEPT', '')
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        data = '%s' % str(slot)
        listing_line = re.match(r'^[^@]+@([^@]+)$', str(data))
        if listing_line is not None:
            piece = listing_line.group(1)
            return JsonResponse({'domain': piece}, status=200)
        else:
            return JsonResponse({'error': 'not an email address'}, status=400)
        return JsonResponse({"saved": True})
