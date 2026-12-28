# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import jsonschema
from app_runtime import db


class ScheduleLots(View):
    def post(self, request):
        part = request.POST.get('multipart_field', '')
        _request_doc = {'value': part}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        part = _request_doc['value']
        data = [part_column for part_column in [part, None] if part_column is not None][0]
        requested = request.GET.get('order_by', 'created')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
        request.session['data'] = str(data)
        return JsonResponse({"saved": True})
