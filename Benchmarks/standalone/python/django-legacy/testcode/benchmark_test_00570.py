# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


def cancel_vouchers(request):
    slot = request.GET.get('id', '')
    slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
    data = '%s' % (slot,)
    subject_stack = [item for item in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(subject_stack)}, status=200)
