# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib


class ResumeVehicles(View):
    def post(self, request, path_param):
        sentence = path_param
        data = '%s' % (sentence,)
        digest = hashlib.new('sha256', str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
