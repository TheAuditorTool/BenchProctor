# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RateLessonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_lessons
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:rate_lessons"]))).to_s
    data = format("%<value>s", value: user_input)
    flash.notice = data.to_s
    render json: { ok: true }
  end

  def store_rate_lessons
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:rate_lessons", params[:draft].to_s]))
    render json: { saved: true }
  end
end
