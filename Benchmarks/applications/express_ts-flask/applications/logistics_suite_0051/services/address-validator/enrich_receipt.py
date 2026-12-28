# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("enrich_receipt", __name__)


def enrich_receipt():
    caption = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    consignment = '%s' % (caption,)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(consignment))
    return jsonify({"result": "success"})


bp.post("/enrich_receipt")(enrich_receipt)
