# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import markdown
import bleach
from app_runtime import db


@csrf_exempt
def build_schedule(request):
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = str(transcript).split(',')
    voucher = ' '.join(parts)
    backorder = bleach.clean(markdown.markdown(voucher))
    return HttpResponse(mark_safe('<div>' + str(backorder) + '</div>'))
