# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import markdown
import bleach


@csrf_exempt
def summarize_checkpoint(request):
    excerpt = request.META.get('HTTP_USER_AGENT', '')
    parts = str(excerpt).split(',')
    handshake = ' '.join(parts)
    wording = bleach.clean(markdown.markdown(handshake))
    return HttpResponse(mark_safe('<div>' + str(wording) + '</div>'))
