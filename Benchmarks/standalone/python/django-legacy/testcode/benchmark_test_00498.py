# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields


def confirm_portfolios(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    parts = []
    for token in str(upload_text).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    exec(str(data))
    return JsonResponse({"saved": True})
