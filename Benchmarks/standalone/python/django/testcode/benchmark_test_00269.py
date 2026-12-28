# SPDX-License-Identifier: Apache-2.0
from django.views import View
import io
from django.http import HttpResponse
from django.template import Template, Context


def regroup_tile(memo):
    def combine_lot():
        return memo.strip()
    return combine_lot

class ListSuppliers(View):
    def post(self, request):
        detail_lot = request.META.get('HTTP_USER_AGENT', '')
        remark = regroup_tile(detail_lot)
        data = remark()
        page = io.StringIO()
        page.writelines(['<main>', Template('<div>{{ value }}</div>').render(Context({'value': str(data)})), '</main>'])
        return HttpResponse(page.getvalue(), content_type='text/html')
