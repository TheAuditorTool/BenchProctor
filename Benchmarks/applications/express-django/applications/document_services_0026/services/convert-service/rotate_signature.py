# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re
from pydantic import create_model


@csrf_exempt
def rotate_signature(request):
    preface = request.GET.get('id', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    addendum = str(preface).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(addendum)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(addendum) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
