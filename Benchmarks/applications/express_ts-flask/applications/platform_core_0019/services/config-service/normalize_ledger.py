# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import re
import os
import pika
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]
_engine = create_engine("sqlite:///" + DB_PATH)

bp = Blueprint("normalize_ledger", __name__)


@bp.route("/normalize_ledger", methods=["POST"])
def normalize_ledger():
    passage = (_amqp_receive('app-events') or b'').decode()
    if passage:
        persona = passage
    else:
        persona = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return jsonify({'error': 'forbidden'}), 400
    handshake = persona
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(handshake))
    return jsonify({"result": "success"})
