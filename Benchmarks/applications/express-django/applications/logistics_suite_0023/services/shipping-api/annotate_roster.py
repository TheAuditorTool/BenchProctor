# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def annotate_roster(request):
    caption = request.body.decode('utf-8')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    reader = make_reader(caption)
    parcel = reader()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if parcel not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    consignment = '/var/app/data/' + parcel
    os.unlink(consignment)
    return JsonResponse({"saved": True})
