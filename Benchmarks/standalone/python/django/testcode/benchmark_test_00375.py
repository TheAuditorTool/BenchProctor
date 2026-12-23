# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import MD4
from marshmallow import Schema, fields


def split_portfolios(request):
    record = request.POST.get('multipart_field', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    content_record = 'json' if str(record).lstrip().startswith('{') else 'text'
    match content_record:
        case 'json':
            data = str(record).strip()
        case _:
            data = str(record)
    digest = MD4.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
