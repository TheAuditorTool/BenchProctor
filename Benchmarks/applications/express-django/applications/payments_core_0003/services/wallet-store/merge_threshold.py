# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def merge_threshold(request):
    notice = request.META.get('HTTP_AUTHORIZATION', '')
    options = {'value': '', 'mode': 'plain'} | {'value': notice}
    remittance = options['value']
    with open('/var/app/data/' + str(remittance), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
