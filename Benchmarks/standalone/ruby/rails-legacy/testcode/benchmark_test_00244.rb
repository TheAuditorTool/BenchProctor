# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class MergeSubscriptionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_subscriptions
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:merge_subscriptions"]))).to_s
    data = user_input.to_s[/\A(.*)\z/m, 1]
    limit = Integer(data.to_s, exception: false)
    if !limit.nil?
      page_size = limit.clamp(1, 100)
      render json: { page_size: page_size }
    else
      render json: { error: "not found" }, status: 404
    end
  end

  def store_merge_subscriptions
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:merge_subscriptions", params[:draft].to_s]))
    render json: { saved: true }
  end
end
