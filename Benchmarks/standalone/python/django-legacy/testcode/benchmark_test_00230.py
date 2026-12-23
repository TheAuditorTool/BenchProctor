# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse
from pydantic import create_model


class RankParcels(View):
    def post(self, request):
        text = request.META.get('HTTP_ACCEPT', '')
        text = create_model('_RequestModel', value=(str | None, None))(value=text).value
        data, panel_tile, clause = str(text).partition('\x00')
        memo = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        data = memo.get(str(data), '/')
        return HttpResponse(status=302, headers={'Location': str(data)})
