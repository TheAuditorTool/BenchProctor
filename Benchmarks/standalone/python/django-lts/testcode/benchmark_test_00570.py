# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields


class ArchiveShifts(View):
    def post(self, request):
        phrase = request.META.get('HTTP_X_FORWARDED_FOR', '')
        phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
        data = re.fullmatch(r'(.*)', str(phrase), re.DOTALL).group(1)
        os.unlink('/var/app/data/' + str(data))
        return JsonResponse({"saved": True})
