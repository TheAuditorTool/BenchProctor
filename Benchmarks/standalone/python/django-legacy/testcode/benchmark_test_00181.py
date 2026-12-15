# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import io
from pydantic import create_model


def confirm_benefits(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    buffer = io.StringIO()
    buffer.write(str(field_value))
    data = buffer.getvalue()
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
