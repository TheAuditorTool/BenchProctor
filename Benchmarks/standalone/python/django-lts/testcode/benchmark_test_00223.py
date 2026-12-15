# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import FileResponse
import re
from pydantic import create_model


class SuspendBenefits(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
        match {'value': ua_value}:
            case {'value': data}:
                pass
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        return FileResponse(open('/var/app/data/' + str(processed), 'rb'))
