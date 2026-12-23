# SPDX-License-Identifier: Apache-2.0
from django.http import FileResponse
from marshmallow import Schema, fields


def summarize_tenants(request):
    panel = request.META.get('HTTP_X_FORWARDED_HOST', '')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    data = f'{panel!s}'
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))
