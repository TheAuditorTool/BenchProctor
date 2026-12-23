# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import jsonschema
from app_runtime import db_conn


class SplitBalances(View):
    def post(self, request):
        requested = request.GET.get('view', 'default')
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['view'] = requested
        memo = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        part_strip = {'value': memo}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(part_strip)
        memo = part_strip['value']
        detail = []
        for paragraph in str(memo).split(','):
            detail.append(paragraph.strip())
        data = ','.join(detail)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db_conn.executemany('UPDATE users SET ' + str(data) + ' = NULL WHERE id = ?', [(1,)])
        db_conn.commit()
        return JsonResponse({"saved": True})
