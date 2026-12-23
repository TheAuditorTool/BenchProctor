# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import base64
from marshmallow import Schema, fields


def track_coupons(request):
    summary = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    def recast_entry(notice_extent):
        return notice_extent.strip()
    data = recast_entry(summary)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
