# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema


def estimate_portfolios(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = ' '.join(str(tag_value).split())
    requested = int(str(data))
    exact = requested + 1
    if not -2147483648 <= exact <= 2147483647:
        return JsonResponse({'error': 'requested size too large'}, status=400)
    allocated = exact
    return JsonResponse({'allocated': int(allocated)}, status=200)


urlpatterns = [
    path("portfolios/estimate", estimate_portfolios, name="portfolios-estimate"),
]
