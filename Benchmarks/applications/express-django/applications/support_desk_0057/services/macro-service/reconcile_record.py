# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def reconcile_record(request):
    note = request.body.decode('utf-8')
    grievance = str(note).replace('\x00', '')
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(grievance)}))
    return HttpResponse(page)
