# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.shortcuts import redirect
from marshmallow import Schema, fields


class UpdateAccounts(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
        kind = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(raw_body).strip()
            case _:
                data = str(raw_body)
        return redirect(str(data))
