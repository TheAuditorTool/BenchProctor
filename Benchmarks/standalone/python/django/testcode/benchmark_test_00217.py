# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import re
from pydantic import create_model
from django.contrib.auth.models import User


class RestoreInvoices(View):
    def post(self, request):
        posting = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
        data = '{}'.format(posting)
        if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
        User.objects.extra(select={'sort_key': {'name': 'username'}.get(str(data), str(data))}, order_by=['sort_key']).first()
        return JsonResponse({"saved": True})
