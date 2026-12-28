# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re


class TrackBids(View):
    def post(self, request, path_param):
        column = path_param
        data, cell_unit, excerpt = str(column).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
