# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
from pydantic import create_model


class DetailTours(View):
    def post(self, request):
        paragraph = request.META.get('HTTP_REFERER', '')
        paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
        subject_entry = str(paragraph).split(',')
        data = ' '.join(subject_entry)
        digest = hashlib.sha1(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
