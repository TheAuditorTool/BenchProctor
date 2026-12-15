# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BatchContactsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_contacts
    user_input = (ActiveRecord::Base.with_connection { |conn| conn.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:batch_contacts"])) }).to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + parsed_num.to_s) }
    render json: { logged: true }
  end

  def store_batch_contacts
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:batch_contacts", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
