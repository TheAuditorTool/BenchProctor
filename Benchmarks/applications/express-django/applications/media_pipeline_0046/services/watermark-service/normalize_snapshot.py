# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import bleach
from marshmallow import Schema, fields


@csrf_exempt
def normalize_snapshot(request):
    remark = request.COOKIES.get('session_token', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    montage = '%s' % (remark,)
    montage = bleach.clean(montage)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return HttpResponse(mark_safe('<div>' + str(montage) + '</div>'))
