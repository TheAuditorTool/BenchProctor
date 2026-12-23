# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import logging
from dataclasses import dataclass
import json


@dataclass
class JournalColumn:
    payload: str
    content_type: str = 'text/plain'
logging.basicConfig(level=logging.INFO)

async def confirm_prescriptions(request: Request):
    portion = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    detail_card = JournalColumn(payload=portion)
    data = detail_card.payload
    logging.info('User action: ' + str(data))
    return {"updated": True}
