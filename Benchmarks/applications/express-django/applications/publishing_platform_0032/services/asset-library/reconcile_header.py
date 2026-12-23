# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
from marshmallow import Schema, fields


@csrf_exempt
def reconcile_header(request):
    subject = request.META.get('HTTP_X_FORWARDED_HOST', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    byline = [item for item in [subject, None] if item is not None][0]
    return FileResponse(open('/var/app/data/' + str(byline), 'rb'))
