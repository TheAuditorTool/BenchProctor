# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import bleach
from marshmallow import Schema, fields


@csrf_exempt
def archive_roster(request):
    note = request.COOKIES.get('session_token', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(note) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
