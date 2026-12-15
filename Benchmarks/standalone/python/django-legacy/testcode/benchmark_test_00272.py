# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
from pydantic import Field, ValidationError, create_model


class SplitQuotes(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        data = '%s' % (cookie_value,)
        page = request.GET.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9_.%]+\\Z")))(value=str(data))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        processed = data
        subprocess.run('echo ' + str(processed), shell=True)
        return JsonResponse({"saved": True, "page": page})
