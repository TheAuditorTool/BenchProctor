# SPDX-License-Identifier: Apache-2.0
from fastapi import Request


async def notify_expenses(request: Request):
    sheet = (await request.body()).decode('utf-8')
    data, subject_leaf, phrase = str(sheet).partition('\x00')
    requested = request.query_params.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session.update({'data': str(data)})
    return {"updated": True, "verbose": requested}
