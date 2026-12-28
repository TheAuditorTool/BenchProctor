# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
import json


async def reconcile_events(request: Request):
    passage = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    page_sheet = {'value': '', 'mode': 'plain'} | {'value': passage}
    data = page_sheet['value']
    return Response(content='name,status\r\n' + str(data) + ',active\r\n', media_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
