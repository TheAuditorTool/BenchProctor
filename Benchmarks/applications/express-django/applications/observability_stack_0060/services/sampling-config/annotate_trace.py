# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def annotate_trace(request):
    memo = db.fetch_one('SELECT name FROM users LIMIT 1')
    def normalize(value):
        return value.strip()
    cohort = normalize(memo)
    return HttpResponse(mark_safe('<div>' + str(cohort) + '</div>'))
