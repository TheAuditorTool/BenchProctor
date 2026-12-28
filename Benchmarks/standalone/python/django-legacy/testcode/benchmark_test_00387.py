# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
import json
from marshmallow import Schema, fields


def tally_budgets(request):
    entry = json.loads(request.body or b'{}').get('payload', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    column_slip = shutil.which(str(entry))
    name = column_slip.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)


urlpatterns = [
    path("budgets/tally", tally_budgets, name="budgets-tally"),
]
