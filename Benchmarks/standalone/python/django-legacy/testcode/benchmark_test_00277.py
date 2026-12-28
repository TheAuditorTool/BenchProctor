# SPDX-License-Identifier: Apache-2.0
from django.shortcuts import redirect


def close_suppliers(request):
    detail = (request.POST.getlist('tags') or [''])[0]
    def restate_row(segment_field):
        yield segment_field
    data = next(restate_row(detail))
    return redirect(str(data))
