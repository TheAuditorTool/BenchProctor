# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReconcilePartnersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_partners
    user_input = (ActiveRecord::Base.with_connection { |conn| conn.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:reconcile_partners"])) }).to_s
    data = [user_input, nil].compact.first
    Rails.logger.info("Action: " + data)
    render json: { status: "ok" }
  end

  def store_reconcile_partners
    ActiveRecord::Base.with_connection { |conn| conn.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:reconcile_partners", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
