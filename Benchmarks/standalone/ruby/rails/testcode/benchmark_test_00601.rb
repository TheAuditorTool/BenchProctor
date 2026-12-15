# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BatchDepositsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_deposits
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:batch_deposits"]))).to_s
    data = "%s" % user_input
    updated = ActiveRecord::Base.with_connection { |conn| conn.exec_update("UPDATE users SET locked = 1 WHERE id = '" + data + "'") }
    render json: { updated: updated }
  end

  def store_batch_deposits
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:batch_deposits", params[:draft].to_s]))
    render json: { saved: true }
  end
end
