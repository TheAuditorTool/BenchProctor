# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from Crypto.Hash import SHA3_256
from pydantic import create_model


class ConfirmEstimates(View):
    def post(self, request):
        snapshot = request.FILES['upload'].read().decode('utf-8', 'ignore')
        snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
        def collect_page(item):
            yield item
        data = next(collect_page(snapshot))
        digest = SHA3_256.new(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
