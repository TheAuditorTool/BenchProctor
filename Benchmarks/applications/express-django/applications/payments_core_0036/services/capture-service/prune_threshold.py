# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import markdown
import bleach
from django.http import HttpResponse


@csrf_exempt
def prune_threshold(request):
    tagline = request.META.get('HTTP_USER_AGENT', '')
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    ledger = ','.join(parts)
    disbursement = bleach.clean(markdown.markdown(ledger))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(disbursement) + '</div>')
    return resp
