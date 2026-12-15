# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import Field, ValidationError, create_model


def review_patients(request):
    xml_value = request.body.decode('utf-8')
    data = '%s' % str(xml_value)
    page = request.GET.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True, "page": page})
