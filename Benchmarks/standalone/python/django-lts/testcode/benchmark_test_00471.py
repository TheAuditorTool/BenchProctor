# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse
from django.template import Template, Context


class DuplicateDevices(View):
    def post(self, request, path_param):
        path_value = path_param
        data, _sep, _rest = str(path_value).partition('\x00')
        page = Template('<div>{{ value }}</div>').render(Context({'value': str(data)}))
        return HttpResponse(page)
