# SPDX-License-Identifier: Apache-2.0
from django.views import View
import base64
from django.http import HttpResponse
from django.template import Template, Context
from marshmallow import Schema, fields


class PauseBalances(View):
    def post(self, request):
        section = request.COOKIES.get('session_token', '')
        section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
        data = base64.b64decode(section).decode('utf-8', 'ignore')
        data = str(data).replace("<script", "")
        page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
        return HttpResponse(page)
