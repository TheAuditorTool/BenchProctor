# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import timeit


async def merge_prescriptions(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    if xml_value:
        data = xml_value
    else:
        data = ''
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
