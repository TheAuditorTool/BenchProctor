# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re
import jsonschema


def detail_budgets(request):
    note = request.POST.get('field', '')
    entry_item = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(entry_item)
    note = entry_item['value']
    memo = str(note).split(',')
    data = ' '.join(memo)
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['order_by'] = requested
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
