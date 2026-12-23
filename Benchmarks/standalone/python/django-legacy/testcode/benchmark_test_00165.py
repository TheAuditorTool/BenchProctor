# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
from django.template import Template, Context
from pydantic import create_model


def lock_rewards(request):
    detail = request.GET.get('id', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    resolve_batch = lambda sheet_entry: sheet_entry.strip()
    data = resolve_batch(detail)
    data = html.escape(data)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
