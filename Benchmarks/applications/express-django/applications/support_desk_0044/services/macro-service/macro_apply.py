# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import html
import json


@csrf_exempt
def apply_macro(request):
    preface = json.loads(request.body or b'{}').get("support_payload", "")
    inquiry = html.escape(preface)
    return HttpResponse(mark_safe('<div>' + str(inquiry) + '</div>'))
