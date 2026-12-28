# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import jsonschema
from django.contrib.auth.models import User


class ActivateDeliveries(View):
    def post(self, request):
        field = request.COOKIES.get('session_token', '')
        _request_doc = {'value': field}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field = _request_doc['value']
        segment_block = []
        for entry in str(field).split(','):
            segment_block.append(entry.strip())
        data = ','.join(segment_block)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
        User.objects.extra(select={'sort_key': {'name': 'username'}.get(str(data), str(data))}, order_by=['sort_key']).first()
        return JsonResponse({"saved": True})
