# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
from pydantic import create_model


def cancel_listings(request):
    part = (request.POST.getlist('tags') or [''])[0]
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    def lay_slip(block_leaf):
        yield block_leaf
    data = next(lay_slip(part))
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
