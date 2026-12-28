# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from django.http import HttpResponse
from pydantic import create_model


class ShowEstimates(View):
    def post(self, request):
        fragment = request.GET.get('id', '')
        fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
        data = '{}'.format(fragment)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        page_record = HttpResponse(content_type='text/html')
        page_record.write('<div>' + str(data) + '</div>')
        return page_record
