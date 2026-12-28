# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json


def assign_timesheets(request):
    record = json.loads(request.body or b'{}').get('payload', '')
    derive_leaf = lambda notice_tile: notice_tile.strip()
    data = derive_leaf(record)
    data = str(data).replace("<script", "")
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
