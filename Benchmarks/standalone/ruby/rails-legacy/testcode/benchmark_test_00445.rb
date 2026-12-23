# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RateAccountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_accounts
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:rate_accounts"]))).to_s
    data = "#{user_input}"
    render html: ("<div>" + data + "</div>").html_safe
  end

  def store_rate_accounts
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:rate_accounts", params[:draft].to_s]))
    render json: { saved: true }
  end
end
