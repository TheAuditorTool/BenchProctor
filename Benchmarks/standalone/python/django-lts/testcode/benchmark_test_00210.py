# SPDX-License-Identifier: Apache-2.0
from django.shortcuts import redirect
from pydantic import create_model


def merge_badges(request):
    section = request.POST.get('field', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = '{}'.format(section)
    return redirect(str(data))
