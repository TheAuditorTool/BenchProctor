# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def reconcile_report(request):
    paragraph = request.body.decode('utf-8')
    backorder = '%s' % (paragraph,)
    voucher = bleach.clean(markdown.markdown(backorder))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(voucher)}))
    return HttpResponse(page)
