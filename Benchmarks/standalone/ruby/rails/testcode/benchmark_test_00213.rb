# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "fileutils"

class CancelPortfoliosController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_portfolios
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:cancel_portfolios"]))).to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    FileUtils.cp("/var/app/data/" + data.to_s, "/var/app/archive/" + File.basename(data.to_s))
    render json: { archived: true }
  end

  def store_cancel_portfolios
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:cancel_portfolios", params[:draft].to_s]))
    render json: { saved: true }
  end
end
