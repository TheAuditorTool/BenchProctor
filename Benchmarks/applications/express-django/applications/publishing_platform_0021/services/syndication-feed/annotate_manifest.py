# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def annotate_manifest(request):
    preface = request.META.get('HTTP_X_FORWARDED_FOR', '')
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    reader = make_reader(preface)
    byline = reader()
    parsed = json.JSONDecoder().decode(str(byline))
    return JsonResponse({'parsed': str(parsed)}, status=200)
