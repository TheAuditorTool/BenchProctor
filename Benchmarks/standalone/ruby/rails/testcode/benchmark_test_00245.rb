# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "zlib"

class ReserveInvoicesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_invoices
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:reserve_invoices"]))).to_s
    data = sprintf("%s", user_input)
    digest = Zlib.crc32(data.to_s).to_s(16)
    render json: { digest: digest }
  end

  def store_reserve_invoices
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:reserve_invoices", params[:draft].to_s]))
    render json: { saved: true }
  end
end
