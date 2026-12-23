# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def submit_leads(request):
    paragraph = request.GET.get('id', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = paragraph if paragraph else 'default'
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
