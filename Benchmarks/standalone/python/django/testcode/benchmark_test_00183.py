# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


def suspend_segments(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '{}'.format(path_value)
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
