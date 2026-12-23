# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def lay_stack(column):
    def adapt_leaf():
        return column.strip()
    return adapt_leaf

def restore_categories(request):
    sheet_line = request.body.decode('utf-8')
    extent = lay_stack(sheet_line)
    data = extent()
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
