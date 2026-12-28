# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from django.http import HttpResponse
from pydantic import create_model


class HoldFulfillments(View):
    def post(self, request):
        item = request.META.get('HTTP_X_FORWARDED_HOST', '')
        item = create_model('_RequestModel', value=(str | None, None))(value=item).value
        def prepare_entry(record_row):
            return record_row.strip()
        data = prepare_entry(item)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        draft = HttpResponse(content_type='text/html')
        draft.write('<div>' + str(data) + '</div>')
        return draft
