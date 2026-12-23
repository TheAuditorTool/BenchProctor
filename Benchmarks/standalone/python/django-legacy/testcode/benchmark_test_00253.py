# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def notify_orders(request):
    record = (request.POST.getlist('tags') or [''])[0]
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    def recast_lot(strip_item):
        return strip_item.strip()
    data = recast_lot(record)
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})
