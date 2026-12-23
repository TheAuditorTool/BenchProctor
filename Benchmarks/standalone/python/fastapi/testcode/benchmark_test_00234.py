# SPDX-License-Identifier: Apache-2.0
from fastapi import Request


def prepare_lot(remark):
    def extend_leaf():
        return remark.strip()
    return extend_leaf

async def assign_accounts(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    section_batch = prepare_lot(raw_body)
    data = section_batch()
    request.session['data'] = str(data)
    return {"updated": True}
