# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import re
from marshmallow import Schema, fields
from app_runtime import db


class EstimateProducts(View):
    def post(self, request, path_param):
        requested = request.GET.get('locale', 'en_US')
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('locale=' + str(requested),))
        cell = path_param
        cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
        data = ' '.join(str(cell).split())
        os.popen('ls -l -- ' + str(data)).read()
        return JsonResponse({"saved": True})
