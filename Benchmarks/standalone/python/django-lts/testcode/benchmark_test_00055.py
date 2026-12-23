# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import base64
from marshmallow import Schema, fields


def tally_discounts(request):
    snapshot = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    def gather_stack(draft_row):
        return draft_row.strip()
    data = gather_stack(snapshot)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
