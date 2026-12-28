# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from marshmallow import Schema, fields


def create_contacts(request):
    section = request.body.decode('utf-8')
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    assemble_lot = lambda memo_leaf: memo_leaf.strip()
    data = assemble_lot(section)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
