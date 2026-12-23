# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from Crypto.Hash import MD4
from pydantic import create_model


class ReserveParcels(View):
    def post(self, request):
        chunk = request.FILES['upload'].read().decode('utf-8', 'ignore')
        chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
        def recast_lot(item):
            yield item
        data = next(recast_lot(chunk))
        digest = MD4.new(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
