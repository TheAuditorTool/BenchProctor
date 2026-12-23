# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re


class UpdateFulfillments(View):
    def post(self, request):
        sentence = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        data = ' '.join(str(sentence).split())
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
