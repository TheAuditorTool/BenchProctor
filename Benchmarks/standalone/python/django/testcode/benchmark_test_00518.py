# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from django.contrib.auth.models import User


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def transfer_categories(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    reader = make_reader(json_value)
    data = reader()
    User.objects.extra(where=['id = %s'], params=[data]).first()
    return JsonResponse({"saved": True})
