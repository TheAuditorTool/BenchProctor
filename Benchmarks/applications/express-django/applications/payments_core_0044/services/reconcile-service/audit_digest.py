# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse


@csrf_exempt
def audit_digest(request):
    heading = request.META.get('HTTP_X_FORWARDED_FOR', '')
    ledger = ' '.join(str(heading).split())
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(ledger) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
