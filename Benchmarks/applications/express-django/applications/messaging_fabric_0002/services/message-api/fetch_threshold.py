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
def fetch_threshold(request):
    phrase = request.META.get('HTTP_X_FORWARDED_FOR', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    reader = make_reader(phrase)
    bulletin = reader()
    parsed = json.JSONDecoder().decode(str(bulletin))
    return JsonResponse({'parsed': str(parsed)}, status=200)
