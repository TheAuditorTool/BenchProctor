# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
from pydantic import create_model
from django.contrib.auth.models import User


class ArchiveSurveys(View):
    def post(self, request):
        basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
        parts = []
        for token in str(basic_user).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
        return JsonResponse({'matches': matches}, status=200)
