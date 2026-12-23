# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
from marshmallow import Schema, fields


def pause_parcels(request):
    posting = request.COOKIES.get('session_token', '')
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    data = '%s' % (posting,)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
