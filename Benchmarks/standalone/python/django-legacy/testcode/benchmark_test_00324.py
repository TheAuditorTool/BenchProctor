# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import re
import jsonschema
from app_runtime import db


class CloseCourses(View):
    def post(self, request):
        requested = request.GET.get('channel', 'stable')
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('channel=' + str(requested),))
        record = request.META.get('HTTP_AUTHORIZATION', '')
        item_stack = {'value': record}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(item_stack)
        record = item_stack['value']
        data, notice, segment = str(record).partition('\x00')
        os.popen('ls -l -- ' + str(data)).read()
        return JsonResponse({"saved": True})
