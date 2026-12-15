# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.shortcuts import redirect
from marshmallow import Schema, fields


class ApproveArticles(View):
    def post(self, request):
        upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
        upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
        data = str(upload_text).replace('\x00', '')
        return redirect(str(data))
