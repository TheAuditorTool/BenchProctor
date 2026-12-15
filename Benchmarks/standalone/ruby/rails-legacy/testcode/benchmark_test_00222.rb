# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SummarizeVendorsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_vendors
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:summarize_vendors"]))).to_s
    unless %w[config.json index.html readme.md].include?(user_input.to_s)
      render json: { error: "forbidden" }, status: 403
      return
    end
    checked_path = user_input
    File.rename("/var/app/uploads/incoming.tmp", checked_path.to_s)
    render json: { moved: true }
  end

  def store_summarize_vendors
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:summarize_vendors", params[:draft].to_s]))
    render json: { saved: true }
  end
end
