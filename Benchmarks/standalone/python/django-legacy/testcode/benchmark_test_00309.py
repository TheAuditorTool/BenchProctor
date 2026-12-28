# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
from marshmallow import Schema, fields


def restore_visits(request):
    notice = request.FILES['upload'].read().decode('utf-8', 'ignore')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    data, entry_item, sentence = str(notice).partition('\x00')
    requested = request.GET.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['dry_run'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
