# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re
from pydantic import create_model


class ApproveBookings(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
        data = '{}'.format(forwarded_host)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        page = io.StringIO()
        page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
        return HttpResponse(page.getvalue(), content_type='text/html')
