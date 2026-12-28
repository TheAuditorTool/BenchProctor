# SPDX-License-Identifier: Apache-2.0
from django.http import FileResponse
import os


def cancel_budgets(request):
    field = request.GET.get('id', '')
    data = '%s' % (field,)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    return FileResponse(open(checked_path, 'rb'))
